import {lazy, Suspense} from "react";

const MainPageAsync = lazy(() => new Promise(resolve =>
    // @ts-ignore
    setTimeout(() => resolve(import('./MainPage')), 1500)
));

export const MainPageSuspense = () => {
    return  <Suspense fallback={<div>Loading ...</div>}>
        <MainPageAsync />
    </Suspense>
}