import Header from "@/app/components/Header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-full">
            <Header />
            <div className="h-full flex flex-col items-center justify-center" >
                {children}
            </div>

        </div>
    )
}