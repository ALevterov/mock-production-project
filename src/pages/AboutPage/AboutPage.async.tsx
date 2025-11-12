import {lazy, Suspense} from 'react';

const AboutPageAsync = lazy(() => new Promise(resolve =>
    // @ts-ignore
    setTimeout(() => resolve(import('./AboutPage')), 1500)
));
export const AboutPageSuspense = () => {
    return  <Suspense fallback={<div>Loading ...</div>}>
        <AboutPageAsync />
    </Suspense>
}