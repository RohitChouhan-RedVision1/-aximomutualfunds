import AnimatedCursor from "react-animated-cursor"
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skelton";
import Tickers from "@/components/landing/tickers/tickers";
import Navbar from "@/components/landing/header/navbar";
import Footer from "@/components/landing/footer/footer";
import { getArn, getServiceData, getSiteData, getSocialMedia } from "@/lib/functions";


export default async function Layout({ children }) {
    const siteData = await getSiteData();
    const services = await getServiceData();
    const socialMedia = await getSocialMedia();
    const arnData = await getArn();
    return (
        <div>
            <Suspense fallback={<Skeleton />}>
                <Tickers />
            </Suspense>
            <Navbar services={services} />
            {children}
            <Footer siteData={siteData} services={services} socialMedia={socialMedia} arnData={arnData} />
        </div>
    );
}