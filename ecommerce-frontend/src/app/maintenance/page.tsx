import { AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PHONE_NUMBER } from '@/lib/client-constants';

const MaintenancePage = () => {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-lg px-4">
                <Card className="w-full">
                    <CardHeader className="text-center">
                        <CardTitle className="flex items-center justify-center gap-2 text-3xl font-bold">
                            <AlertTriangle className="h-8 w-8 text-yellow-500" />
                            Site Bakımda
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        {/* <Alert>
              <AlertDescription className="text-center text-lg">
                We're currently performing scheduled maintenance to improve our services.
              </AlertDescription>
            </Alert> */}

                        <div className="space-y-4 text-center">
                            <p className="text-gray-600">
                                Ekibimiz siteyi açmak için elinden geleni yapmakta, yaşadığınız zorluklar için özür dileriz.
                            </p>

                            <div className="bg-gray-100 rounded-lg p-4">
                                <h3 className="font-semibold mb-2">Beklenen Açılma Süresi</h3>
                                <p className="text-gray-600">
                                    En geç 02:00 05 Nisan 2025 sonrasında girilebilmeli. Eğer bu tarihten sonra hala giremiyorsanız, lütfen instagram üzerinden destek ekibimizle iletişime geçin.
                                </p>
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-4">
                        <div className="w-full flex justify-center gap-4">
                            {/* <Button variant="outline" onClick={() => window.location.reload()}>
                Sayfayı Yenile
              </Button> */}
                            {/* <Link href={`https://wa.me/${PHONE_NUMBER}`}>
                                <Button>
                                    İletişime Geç
                                </Button>
                            </Link> */}
                        </div>

                        <p className="text-sm text-gray-500 text-center">
                            Acil bir durumda, lütfen <a href={`tel:+${PHONE_NUMBER}`} className="text-blue-500">+90 543 361 36 73</a> numarasını arayın.
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};

export default MaintenancePage;