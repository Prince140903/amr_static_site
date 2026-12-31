import React, { useState } from "react";
import { companyInfo } from "../data";
import ClientsSlider from "../components/ClientsSlider";

export default function FabricationWorks() {
  const imageNames = [
    "AMR update .jpeg",
    "IMG_20261116_110423777.jpg.jpeg",
    "IMG_20261116_113810460.jpg.jpeg",
    "IMG_20261116_113833884.jpg.jpeg",
    "IMG_20261116_113949713.jpg.jpeg",
    "IMG_20261116_114259643.jpg.jpeg",
    "IMG_20261116_114345254.jpg.jpeg",
    "IMG_20261116_114436747.jpg.jpeg",
    "IMG_20261116_114511549.jpg.jpeg",
    "IMG_20261116_114559307.jpg.jpeg",
  ];

  const videoNames = [
    "VID_20261116_110559945.mp4",
    "VID_20261116_113711523.mp4",
    "VID_20261116_114048904.mp4",
  ];

  const allImages = imageNames.map((name, i) => ({
    src: `/assets/updated/${encodeURI(name)}`,
    id: `updated-img-${i + 1}`,
  }));

  const allVideos = videoNames.map((name, i) => ({
    src: `/assets/updated/${name}`,
    id: `updated-video-${i + 1}`,
  }));

  const imageGroups = [
    allImages.slice(0, 4),
    allImages.slice(4, 7),
    allImages.slice(7, 10),
  ];

  const mediaBlocks = [];
  allVideos.forEach((video, i) => {
    mediaBlocks.push({ type: "video", id: video.id, src: video.src });
    if (imageGroups[i]?.length) {
      mediaBlocks.push({
        type: "images",
        id: `grid-${i}`,
        images: imageGroups[i],
      });
    }
  });

  const [_failedImages, setFailedImages] = useState([]);

  const handleImageError = src => {
    setFailedImages(prev => (prev.includes(src) ? prev : [...prev, src]));
  };

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="text-xs font-bold tracking-widest text-amr-orange uppercase">
              Fabrication Works
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              AMR Engineering Works – Fabrication & Machining
            </h1>
            <p className="text-slate-600 leading-relaxed">
              More than 20 years of machining & manufacturing expertise. AMR, an
              Indian company, established in 2009. We assist customers by
              offering complete fabrication packages, which include metal
              bending and rolling, surface treatment, and CAD design and
              engineering.
            </p>
          </div>
          <img
            src="/fabrication/banner.jpg"
            alt="fabrication Banner"
            className="w-full h-full object-contain"
          />

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
                Fabrication Services
              </h2>
              <p className="text-slate-600 mb-4">
                We have a wealth of experience customising and fabricating
                structural steel products for many different industries.
              </p>
              <h3 className="font-bold text-slate-800 mb-2">
                List of Machineries
              </h3>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• Arc Welding Machine - 05 nos.</li>
                <li>• CO2 Welding Machine - 01 no.</li>
                <li>• Hand Grinder - 06 nos.</li>
                <li>• Profile Gas Cutting Machine - 01 no.</li>
              </ul>
              <h3 className="font-bold text-slate-800 mt-4 mb-2">
                List of Manpower
              </h3>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• Fitter - 02 nos.</li>
                <li>• Welder - 03 nos.</li>
                <li>• Grinder - 02 nos.</li>
                <li>• Helper - 02 nos.</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
                Machining Services
              </h2>
              <p className="text-slate-600 mb-4">
                We have a wealth of experience of machining with steel, plastic
                products for many different industries.
              </p>
              <h3 className="font-bold text-slate-800 mb-2">
                List of Machineries
              </h3>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• CNC Machine Dia 350 x 800 MM Long - 01 no.</li>
                <li>• VMC Machine Size L 850 x H 500 x W 600 MM - 01 no.</li>
                <li>• Lathe Machines (4–18 Fit) - multiple nos.</li>
                <li>• Milling Machine 2 No - 02 no.</li>
                <li>• Drill Machines - 02 no.</li>
                <li>• Gear Hobbing Machines - 02 no.</li>
                <li>• Bandsaw Cutting Machines - 02 no.</li>
              </ul>
              <h3 className="font-bold text-slate-800 mt-4 mb-2">
                List of Manpower
              </h3>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• Fitter - 01 nos.</li>
                <li>• Turner - 08 nos.</li>
                <li>• Grinder - 02 nos.</li>
                <li>• Helper - 02 nos.</li>
              </ul>
            </div>
          </div>

          {/* Machine Inventory Table */}
          <div>
            <div className="text-center mb-8">
              <div className="text-xs font-bold tracking-widest text-amr-orange uppercase mb-2">
                Equipment
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Machine Inventory Table
              </h2>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800 text-white">
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Machine No.</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Machine Make</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Year of Manufacturing</th>
                    <th className="px-4 py-3 font-semibold">Machine Between Center / Travel</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Machine Chuck Dia.</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Max Turn Length</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Max Turn Dia.</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Remark</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { no: 1,  make: "ACE Micromatic LT-2 LM-800",  year: "2023", travel: "350 mm × 800 mm", chuck: "250 mm", turnLen: "700 mm", turnDia: "300 mm", remark: "CNC Machine" },
                    { no: 2,  make: "LMW LX20T-L5",                 year: "2026", travel: "200 mm × 400 mm", chuck: "200 mm", turnLen: "300 mm", turnDia: "220 mm", remark: "CNC Machine" },
                    { no: 3,  make: "ACE Micromatic J300 LM",        year: "2025", travel: "200 mm × 300 mm", chuck: "200 mm", turnLen: "200 mm", turnDia: "220 mm", remark: "CNC Machine" },
                    { no: 4,  make: "LMW LL20 L7",                   year: "2026", travel: "300 mm × 500 mm", chuck: "250 mm", turnLen: "600 mm", turnDia: "300 mm", remark: "CNC Machine" },
                    { no: 5,  make: "Cosmos CVM 800",                 year: "2026", travel: "L 800 mm × W 500 mm × H 500 mm", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "VMC Machine" },
                    { no: 6,  make: "ACE Micromatic V850",            year: "2023", travel: "L 800 mm × W 500 mm × H 500 mm", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "VMC Machine" },
                    { no: 7,  make: "Lathe Machine",                  year: "NA",   travel: "NA", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "4 ft – 28 ft" },
                    { no: 8,  make: "Milling Machine",                year: "NA",   travel: "NA", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "1 m × 500 mm" },
                    { no: 9,  make: "Manual Drilling Machine",        year: "NA",   travel: "NA", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "300 mm Center Height" },
                    { no: 10, make: "Radial Drill Machine",           year: "NA",   travel: "NA", chuck: "NA", turnLen: "NA", turnDia: "NA", remark: "1 m" },
                  ].map((row, i) => (
                    <tr
                      key={row.no}
                      className={`border-t border-slate-100 ${i % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-orange-50 transition-colors`}
                    >
                      <td className="px-4 py-3 font-semibold text-slate-700 text-center">{row.no}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{row.make}</td>
                      <td className="px-4 py-3 text-slate-600 text-center">{row.year}</td>
                      <td className="px-4 py-3 text-slate-600">{row.travel}</td>
                      <td className="px-4 py-3 text-slate-600 text-center">{row.chuck}</td>
                      <td className="px-4 py-3 text-slate-600 text-center">{row.turnLen}</td>
                      <td className="px-4 py-3 text-slate-600 text-center">{row.turnDia}</td>
                      <td className="px-4 py-3 text-slate-600 font-medium">{row.remark}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <ClientsSlider clients={companyInfo.clients} />

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-4 text-center">
              Gallery
            </h2>
            <p className="text-slate-600 text-center mb-12">
              Fabrication & machining works executed by AMR Engineering Works.
            </p>

            {mediaBlocks.map((block) => {
              if (block.type === "video") {
                return (
                  <div
                    key={block.id}
                    className="w-full h-[520px] bg-slate-200 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center mb-12"
                  >
                    <video
                      src={block.src}
                      className="w-full h-full object-contain"
                      controls
                      playsInline
                      muted
                      preload="metadata"
                    />
                  </div>
                );
              }

              return (
                <div
                  key={block.id}
                  className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12"
                >
                  {block.images.map((image) => (
                    <div
                      key={image.id}
                      className="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center"
                    >
                      <img
                        src={image.src}
                        alt={`Fabrication ${image.id}`}
                        className="w-full h-full object-contain"
                        loading="lazy"
                        onError={() => handleImageError(image.src)}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
