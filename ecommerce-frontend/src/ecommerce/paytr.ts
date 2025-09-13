"use server"

import { FormState } from "@/app/(shop)/cart/definitions";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "@/lib/client-constants";
import { getIPv4Address } from "@/lib/service";
import axios from "axios";
import { randomBytes, createHmac } from "crypto";
import { z } from 'zod';
import { applyCoupon, createOrder } from "./orders";
import { TEST_MODE, MERCHANT_FAIL_URL, MERCHANT_ID, MERCHANT_KEY, MERCHANT_OK_URL, MERCHANT_SALT } from "@/lib/server-constants";
import { NEXT_BASE_URL } from '@/lib/client-constants';
import { server_calculateCartProductsTotal, server_calculateFinalCartProductsTotal } from "@/lib/server/utils";
import { server_getAccuratePrice } from "@/lib/server/serverDiscountUtils";
import dompurify from "isomorphic-dompurify";


const ContactInformationSchema = z.object({
    email: z.string().email({ message: "Geçersiz e-posta adresi. " }),
    name: z.string().min(2, { message: "İsim en az 2 karakter uzunluğunda olmalı. " }),
    surname: z.string().min(2, { message: "Soyisim en az 2 karakter uzunluğunda olmalı. " }),
    phone: z.string().min(10, { message: "Telefon numarası en az 10 rakam olmalı. " }).max(12, { message: "Telefon numarası en fazla 12 rakam olmalı. " }),
    customerNote: z.string().optional(),
    giftee: z.string().optional().nullable(),
});

const validationSchema = z.object({
    email: z.string().email({ message: "Geçersiz E-Posta Adresi. " }),
    name: z.string().min(2, { message: "İsim en az 2 karakter uzunluğunda olmalı. " }),
    surname: z.string().min(2, { message: "Soyisim en az 2 karakter uzunluğunda olmalı. " }),
    phone: z.string().min(10, { message: "Telefon numarası en az 10 rakam olmalı. " }).max(12, { message: "Telefon numarası en fazla 12 rakam olmalı. " }),
    customerNote: z.string().optional(),
    giftee: z.string().optional().nullable(),
    country: z.string(),
    address: z.string().min(5, { message: "Adres en az 5 karakter uzunluğunda olmalı. " }),
    district: z.string().min(2, { message: "İlçe en az 2 karakter uzunluğunda olmalı. " }),
    city: z.string().min(2, { message: "Şehir en az 2 karakter uzunluğunda olmalı." }),//.refine(value => value !== "seciniz", { message: "Şehir Seçilmeli. " }),
    zipCode: z.preprocess(
        (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
        z
            .string()
            .regex(/^\d+$/, { message: 'Posta kodu sadece rakamlardan oluşmalı. ' })
            .length(5, { message: 'Posta kodu 5 karakterden oluşmalı. ' })
            .optional()
    )
});


export async function validateContactInformation(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validationResult = ContactInformationSchema.safeParse({
        email: formData.get('email'),
        name: formData.get('name'),
        surname: formData.get('surname'),
        phone: formData.get('phone'),
        customerNote: formData.get('customerNote'),
        giftee: formData.get('giftee'),
    });

    if (!validationResult.success) {
        return {
            errors: validationResult.error.flatten().fieldErrors,
            currentSection: prevState.currentSection,
        };
    }

    // If validation succeeds, you can perform additional actions here
    // for now, we'll just go to the next section
    return {
        email: formData.get('email') as string,
        name: formData.get('name') as string,
        surname: formData.get('surname') as string,
        phone: formData.get('phone') as string,
        customerNote: formData.get('customerNote') as string,
        giftee: formData.get('giftee') as string,
        country: prevState.country,
        address: prevState.address,
        district: prevState.district,
        city: prevState.city,
        zipCode: prevState.zipCode,
        currentSection: 1,
    };
}

export async function validate(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const validationResult = validationSchema.safeParse({
        email: prevState.email,
        name: prevState.name,
        surname: prevState.surname,
        phone: prevState.phone,
        customerNote: prevState.customerNote,
        giftee: prevState.giftee,
        country: formData.get('country'),
        address: formData.get('address'),
        district: formData.get('district'),
        city: formData.get('city'),
        zipCode: formData.get('zipCode'),
    });

    if (!validationResult.success) {
        return {
            email: prevState.email,
            name: prevState.name,
            surname: prevState.surname,
            phone: prevState.phone,
            customerNote: prevState.customerNote,
            giftee: prevState.giftee,
            errors: validationResult.error.flatten().fieldErrors,
            currentSection: prevState.currentSection,
        };
    }



    // If validation succeeds, you can perform additional actions here
    return {
        email: prevState.email,
        name: prevState.name,
        surname: prevState.surname,
        phone: prevState.phone,
        customerNote: prevState.customerNote,
        giftee: prevState.giftee,
        country: formData.get('country') as string || prevState.country,
        address: formData.get('address') as string || prevState.address,
        district: formData.get('district') as string || prevState.district,
        city: formData.get('city') as string || prevState.city,
        zipCode: formData.get('zipCode') as string || prevState.zipCode,
        currentSection: 2,
    };
}

export async function processPayment(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const paymentMethod = prevState.paymentMethod || formData.get('paymentMethod') as string

    let { email, name, surname, phone, customerNote, coupon, discountedTotal, giftee } = prevState

    if (email && dompurify.sanitize(email) !== email) {
        return {
            ...prevState,
            message: 'E-mailinizde kabul edilmeyen karakterler var.'
        };
    }
    if (name && dompurify.sanitize(name) !== name) {
        return {
            ...prevState,
            message: 'İsminizde kabul edilmeyen karakterler var.'
        };
    }
    if (surname && dompurify.sanitize(surname) !== surname) {
        return {
            ...prevState,
            message: 'Soyisminizde kabul edilmeyen karakterler var.'
        };
    }
    if (phone && dompurify.sanitize(phone) !== phone) {
        return {
            ...prevState,
            message: 'Telefon numaranızda kabul edilmeyen karakterler var.'
        };
    }
    if (customerNote && dompurify.sanitize(customerNote) !== customerNote) {
        return {
            ...prevState,
            message: 'Sipariş notunuzda kabul edilmeyen karakterler var.'
        };
    }
    if (coupon && dompurify.sanitize(coupon) !== coupon) {
        return {
            ...prevState,
            message: 'Kuponunuzda kabul edilmeyen karakterler var.'
        };
    }
    if (giftee && dompurify.sanitize(giftee) !== giftee) {
        return {
            ...prevState,
            message: 'Hediye alan seçiminizde kabul edilmeyen karakterler var.'
        };
    }

    // cant sanitize since it is a number
    // if (discountedTotal) {
    //     discountedTotal = dompurify.sanitize(discountedTotal)
    // }


    let couponAppliedTotal;
    if (coupon) {
        const result = await applyCoupon(coupon)
        couponAppliedTotal = Number(result.discountedTotal.toFixed(2))
        if (couponAppliedTotal !== discountedTotal) {
            return {
                ...prevState,
                message: 'Birşeyler yanlış gitti.'
            };
        }
    }



    let country = prevState.country || formData.get('country') as string
    let address = prevState.address || formData.get('address') as string
    let district = prevState.district || formData.get('district') as string
    let city = prevState.city || formData.get('city') as string
    let zipCode = prevState.zipCode || formData.get('zipCode') as string
    let products = prevState.products


    if (country && dompurify.sanitize(country) !== country) {
        return {
            ...prevState,
            message: 'Ülke seçiminizde kabul edilmeyen karakterler var.'
        };
    }
    if (address && dompurify.sanitize(address) !== address) {
        return {
            ...prevState,
            message: 'Adres seçiminizde kabul edilmeyen karakterler var.'
        };
    }
    if (district && dompurify.sanitize(district) !== district) {
        return {
            ...prevState,
            message: 'İlçe seçiminizde kabul edilmeyen karakterler var.'
        };
    }
    if (city && dompurify.sanitize(city) !== city) {
        return {
            ...prevState,
            message: 'Şehir seçiminizde kabul edilmeyen karakterler var.'
        };
    }
    if (zipCode && dompurify.sanitize(zipCode) !== zipCode) {
        return {
            ...prevState,
            message: 'Posta kodu seçiminizde kabul edilmeyen karakterler var.'
        };
    }


    if (!products) {
        return {
            ...prevState,
            message: 'Sepette ürün bulunamadı.'
        };
    }

    const REQUEST_URL = 'https://www.paytr.com/odeme/api/get-token'

    const generateUniqueMerchantOid = () => {
        const PREFIX = 'IN'
        const timestamp = Date.now()
        const randomSuffix = randomBytes(4).toString('hex').toString()
        return `${PREFIX}${timestamp}${randomSuffix}`
    }
    const merchant_oid = generateUniqueMerchantOid();

    const user_name = name?.trim() + ' ' + surname?.trim()
    const user_address = address?.trim() + ' ' + district?.trim() + ' ' + city?.trim() + ' Posta Kodu: ' + zipCode?.trim()
    const user_phone = phone?.trim()

    const totalPrice = await server_calculateCartProductsTotal(products) // total price to see if free shipping is available

    const payment_amount = Math.round(await server_calculateFinalCartProductsTotal(products) * 100) // final payment

    if (products && products.length === 1 && products[0].product.categories?.some(category => category.category == 'crosssell')) {
        return {
            ...prevState,
            message: 'Sepetinizdeki ürün tek başına geçersiz. Lütfen sepetinizi kontrol edin.'
        };
    }

    const basket = products.map((product: any) => ([product.product.name, server_getAccuratePrice(product.product), product.quantity]))

    let freeShipping = true
    if (totalPrice < FREE_SHIPPING_THRESHOLD) {
        basket.push(['Kargo Ücreti', SHIPPING_COST, 1])
        freeShipping = false
    }

    let user_basket = Buffer.from(JSON.stringify(basket)).toString('base64')

    const MAX_INSTALLMENT = 12
    const NO_INSTALLMENT = 0
    const CURRENCY = 'TL'
    const TIMEOUT_LIMIT = 30
    const DEBUG_ON = 1
    const LANG = 'tr'

    let user_ip;
    if (paymentMethod === 'card') {
        user_ip = await getIPv4Address();
        if (!user_ip) {
            return {
                ...prevState,
                message: 'IPv4 adresiniz edinilemedi. Lütfen havale seçeneğini kullanın.'
            };
        }
    }

    const hashSTR = `${MERCHANT_ID}${user_ip}${merchant_oid}${email}${couponAppliedTotal && couponAppliedTotal > 0 ? couponAppliedTotal * 100 : payment_amount}${user_basket}${NO_INSTALLMENT}${MAX_INSTALLMENT}${CURRENCY}${TEST_MODE}`
    const paytr_token = hashSTR + MERCHANT_SALT
    const token = createHmac('sha256', MERCHANT_KEY).update(paytr_token).digest('base64');

    const order = await createOrder(
        merchant_oid,
        email,
        name,
        surname,
        phone,
        customerNote,
        giftee,
        country,
        address,
        district,
        city,
        zipCode,
        user_ip ? user_ip : undefined,
        couponAppliedTotal && couponAppliedTotal > 0 ? couponAppliedTotal * 100 : payment_amount,
        coupon,
        paymentMethod,
        freeShipping,
        TEST_MODE,
    );

    let response;
    if (paymentMethod === 'card') {
        response = await axios.post(
            REQUEST_URL,
            {
                merchant_id: MERCHANT_ID,
                merchant_key: MERCHANT_KEY,
                merchant_salt: MERCHANT_SALT,
                email: email,
                giftee: giftee,
                payment_amount: couponAppliedTotal && couponAppliedTotal > 0 ? Math.round(couponAppliedTotal * 100) : payment_amount,
                merchant_oid: merchant_oid,
                user_name: user_name,
                user_address: user_address,
                user_phone: user_phone,
                merchant_ok_url: MERCHANT_OK_URL + '?id=' + merchant_oid,
                merchant_fail_url: MERCHANT_FAIL_URL,
                user_basket: user_basket,
                user_ip: user_ip,
                timeout_limit: TIMEOUT_LIMIT,
                debug_on: DEBUG_ON,
                test_mode: TEST_MODE,
                lang: LANG,
                no_installment: NO_INSTALLMENT,
                max_installment: MAX_INSTALLMENT,
                currency: CURRENCY,
                paytr_token: token,
            },
            {
                headers: { 'content-type': 'application/x-www-form-urlencoded' },
            },
        )
    } else if (paymentMethod === 'eft') {
        response = {
            data: {
                merchant_oid: merchant_oid,
            }
        }
    } else {
        return {
            ...prevState,
            errors: {
                paymentMethod: [
                    "Seçili Ödeme Yöntemi Hatalı"
                ]
            },
        }
    }

    // Call the payTR API to get the token
    return {
        ...prevState,
        currentSection: 2,
        response: response?.data
    };
}

export async function handleCheckoutNext(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {
    let result;
    let redirectURL
    if (prevState.currentSection === 0) {
        const validationResult = await validateContactInformation(prevState, formData);
        return validationResult;
    } else if (prevState.currentSection === 1) {
        const validation = await validate(prevState, formData);
        return validation;
    } else if (prevState.currentSection === 2) {
        result = await processPayment(prevState, formData);
        if (result?.response?.token) {
            redirectURL = (new URL('/payment?token=' + result?.response?.token, NEXT_BASE_URL)).toString();
        } else if (result?.response?.merchant_oid) {
            redirectURL = (new URL('/odeme-basarili-havale?id=' + result?.response?.merchant_oid, NEXT_BASE_URL)).toString();
        }
    }
    return {
        ...prevState,
        ...result,
        redirectURL,
    }
}

export async function handleCheckoutPrev(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {

    return {
        email: formData.get('email') as string,
        name: formData.get('name') as string,
        surname: formData.get('surname') as string,
        phone: formData.get('phone') as string,
        giftee: formData.get('giftee') as string,
        country: formData.get('country') as string,
        address: formData.get('address') as string,
        district: formData.get('district') as string,
        city: formData.get('city') as string,
        zipCode: formData.get('zipCode') as string,
        paymentMethod: formData.get('paymentMethod') as string,
        ...prevState,
        currentSection: prevState.currentSection - 1,
    };
}