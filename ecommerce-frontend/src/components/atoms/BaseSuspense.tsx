import { Suspense } from "react";
import Loading from "./Loading";

export default function BaseSuspense({ children }: { children: React.ReactNode }) {
    return (
        <Suspense fallback={<Loading />}>
            {children}
        </Suspense>
    );
}