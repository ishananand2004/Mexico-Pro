
const sections = [
    {
      title: "Built for Scale",
      points: ["Generate thousands of SKUs at once", "Reduce per-SKU cost", "Eliminate production bottlenecks"]
    },
    {
      title: "Unmatched Accuracy",
      points: ["Ultra-realistic visuals", "Color & pattern consistency", "True-to-life textures"]
    },
    {
      title: "Marketplace-Ready Outputs",
      points: ["Consistent angles across all products", "Preconfigured templates", "Marketplace-compliant sets"]
    },
    {
      title: "Faster Go-to-Market",
      points: ["Skip long studio schedules", "Instant replenishment updates", "Launch faster, sell faster"]
    }
  ];
  
  export default function WhyChooseUs() {
    return (
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto">
          {sections.map((item, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl w-full md:w-1/2 p-6">
              <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
              <ul className="space-y-2 text-gray-600">
                {item.points.map((point, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✔</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    );
  }
  