import { Header } from '@/components/ui/header';

export default function LandingPage() {
    const navItems = [
        { name: 'Features', href: '#features' },
        { name: 'Benefits', href: '#benefits' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Testimonial', href: '#testimonial' },
    ];

    const handleGetStarted = () => {
        console.log('Get Started clicked');
        // Add your navigation logic here
    };

    return (
        <div className="min-h-screen bg-white">
            <Header
                logo={{ text: 'Moolva', subtitle: 'Bulk Email' }}
                navItems={navItems}
                ctaButton={{ text: 'Get Started', onClick: handleGetStarted }}
                variant="default"
            />

            {/* Main content with top padding to account for fixed header */}
            <main className="pt-20">
                <div className="container mx-auto px-6 py-20">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                            Welcome to Your Landing Page
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                            This is a demo page showing the modular header component in action.
                        </p>
                    </div>
                </div>

                {/* Demo sections for navigation */}
                <section id="features" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Features</h2>
                        <p className="text-gray-600">Amazing features section</p>
                    </div>
                </section>

                <section id="benefits" className="py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits</h2>
                        <p className="text-gray-600">Great benefits section</p>
                    </div>
                </section>

                <section id="pricing" className="py-20 bg-gray-50">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing</h2>
                        <p className="text-gray-600">Competitive pricing section</p>
                    </div>
                </section>

                <section id="testimonial" className="py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Testimonials</h2>
                        <p className="text-gray-600">Customer testimonials section</p>
                    </div>
                </section>
            </main>
        </div>
    );
}