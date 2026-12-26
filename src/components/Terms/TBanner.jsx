import terms from "../../content/terms.json";

const TBanner = () => {
  return (
    <div className="kp-section px-6 pt-32 pb-12 md:pt-40 md:pb-16 border-b border-white/10">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white">{terms.title}</h1>
        <p className="mt-4 text-gray-400">Last updated on {terms.updated}</p>
        <p className="mt-6 text-gray-300">{terms.intro}</p>
      </div>
    </div>
  );
};

export default TBanner;
