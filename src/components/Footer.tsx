import { useEffect } from "react";

export function Footer() {
    const currentYear = new Date().getFullYear();
    useEffect(()=>{console.log("footer cargado")},[]);
    return (
        <footer className="border-t border-gray-200 py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center">
                    <p className="text-gray-600 text-sm">
                        © {currentYear} All rights reserved.
                    </p>
                    <nav className="flex gap-6">
                        <a href="#" className="text-gray-600 text-sm hover:text-gray-900">
                            Privacy
                        </a>
                        <a href="#" className="text-gray-600 text-sm hover:text-gray-900">
                            Terms
                        </a>
                        <a href="#" className="text-gray-600 text-sm hover:text-gray-900">
                            Contact
                        </a>
                    </nav>
                </div>
            </div>
        </footer>
    );
}