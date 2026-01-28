import corporateOffice from '../../assets/portfolio/Corporate office interior.jpg';
import designConsultation from '../../assets/portfolio/Design Consultation.jpg';
import modernBedroom from '../../assets/portfolio/Modern Bedroom.jpg';
import modernKitchen from '../../assets/portfolio/Modern Kitchen.jpg';
import modernLivingroom from '../../assets/portfolio/Modern Livingroom.jpg';
import renovationWorks from '../../assets/portfolio/Renovation Works.jpg';

const projects = [
  {
    image: modernLivingroom,
    title: 'Modern Livingroom',
    category: 'Residential'
  },
  {
    image: modernBedroom,
    title: 'Modern Bedroom',
    category: 'Residential'
  },
  {
    image: modernKitchen,
    title: 'Modern Kitchen',
    category: 'Residential'
  },
  {
    image: corporateOffice,
    title: 'Corporate office interior',
    category: 'Commercial'
  },
  {
    image: renovationWorks,
    title: 'Renovation Works',
    category: 'Renovation'
  },
  {
    image: designConsultation,
    title: 'Design Consultation',
    category: 'Consultation'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-[#003366]">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore a selection of our finest interior design projects, showcasing our versatility and attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="absolute inset-x-0 bottom-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[#F7941D] font-medium text-sm mb-2 block">{project.category}</span>
                <h3 className="text-white text-2xl font-bold mb-2">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
