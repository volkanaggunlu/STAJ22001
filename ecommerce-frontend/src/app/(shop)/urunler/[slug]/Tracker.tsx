import { useEffect } from 'react';
import { sendGTMEvent } from '@next/third-parties/google'
import { Product } from '@/lib/types/Product';
import { useDiscount } from '@/hooks/use-discount';
import { client_getAccuratePrice } from '@/lib/client/discountUtils';
import { NODE_ENV } from '@/lib/server-constants';

export default function Tracker({ product }: { product: Product }) {

    let finishedItem: any = null;

    const { discountInfo } = useDiscount();
    const hasDiscount = discountInfo?.hasDiscount;

    useEffect(() => {
        if (!finishedItem) {
            return;
        }
        const _sendGTMEvent = () => {
            finishedItem.price = client_getAccuratePrice(hasDiscount ?? false, product);

            sendGTMEvent({
                event: 'view_item',
                ecommerce: {
                    currency: 'TRY',
                    value: client_getAccuratePrice(hasDiscount ?? false, product),
                    items: [finishedItem],
                }
            })
        }

        if (NODE_ENV == "production") {
            _sendGTMEvent();
        }
    }, [finishedItem]);

    // google analytics item
    const item = {
        item_id: product._id,
        item_name: product.name,
    } as {
        item_id: string;
        item_name: string;
        [key: string]: any;
    }

    if (product.categories === undefined) {
        return null;
    }

    product.categories.forEach((category, index) => {
        item[`item_category_${index === 0 ? 0 : index}`] = category.category;
    });

    finishedItem = item;

    return null;
};