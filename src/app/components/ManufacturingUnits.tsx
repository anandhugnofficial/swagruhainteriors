
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import machine1 from '../../assets/machinary/machine-1.jpg';
import machine2 from '../../assets/machinary/machine-2.jpg';
import machine3 from '../../assets/machinary/machine-3.jpg';
import machine4 from '../../assets/machinary/machine-4.jpg';
import machine5 from '../../assets/machinary/machine-5.jpg';
import machine6 from '../../assets/machinary/machine-6.jpg';

const manufacturingImages = [
    {
        src: machine1,
        alt: "Advanced Woodworking Machinery"
    },
    {
        src: machine2,
        alt: "Spacious Factory Floor"
    },
    {
        src: machine3,
        alt: "Precision Cutting Tools"
    },
    {
        src: machine4,
        alt: "Material Assembly Area"
    },
    {
        src: machine5,
        alt: "High-Quality Craftsmanship"
    },
    {
        src: machine6,
        alt: "Modern Manufacturing Setup"
    }
];

export function ManufacturingUnits() {
    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
    };

    return (
        <section id="manufacturing" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-[#F7941D] font-semibold tracking-wider uppercase text-sm">Infrastructure</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-[#003366]">
                        Our Manufacturing Units
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        State-of-the-art facilities equipped with modern machinery to ensure precision and quality in every piece we create.
                    </p>
                </div>

                {/* Desktop Grid View */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {manufacturingImages.map((image, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 aspect-[4/3]">
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    ))}
                </div>

                {/* Mobile Carousel View */}
                <div className="md:hidden">
                    <Slider {...settings}>
                        {manufacturingImages.map((image, index) => (
                            <div key={index} className="px-2">
                                <div className="relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 aspect-[4/3]">
                                    <img
                                        src={image.src}
                                        alt={image.alt}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}
