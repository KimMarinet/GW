import Image from 'next/image';
import LoginInteraction from './LoginInteraction';

export default function LoginPage() {
    return (
        <div className="relative min-h-screen flex flex-col overflow-hidden bg-black">
            {/* Background Image - Option to re-enable if user decides to bring it back later, currently black background */}
            {/* <div className="absolute inset-0 z-0"> ... </div> */}

            {/* Header */}
            <header className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center animate-fade-in-down">
                {/* Logo */}
                <div className="flex items-center">
                    <div className="relative w-40 h-12">
                        <Image
                            src="/images/logo/logo.png"
                            alt="Company Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Interactive Login Button */}
                <LoginInteraction />
            </header>

            {/* Main Content */}
            <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Side: Headlines & Information */}
                <div className="text-white space-y-10 animate-fade-in-up md:pr-8">
                    <div className="space-y-6">
                        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-200">
                            VisuaL Tech<br />Groupware
                        </h1>
                        <div className="space-y-4">
                            <p className="text-2xl text-gray-200 font-light leading-relaxed">
                                Empowering Your Business Through<br />
                                <span className="font-semibold text-white">Clear Visual Data Insights</span>
                            </p>
                            <p className="text-xl text-gray-400 font-light">
                                Transforming Complex Workflows into<br />
                                Intuitive Digital Assets
                            </p>
                        </div>
                    </div>

                    <div>
                        <a
                            href="https://www.visualtech.co.kr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
                        >
                            <span>Visit Website</span>
                            <svg
                                className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Right Side: Empty Placeholder */}
                <div className="hidden lg:block w-full h-full min-h-[400px]">
                    {/* Future design space */}
                </div>
            </main>
        </div>
    );
}
