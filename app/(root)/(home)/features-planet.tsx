import Image from 'next/image';
import PlanetImg from '@/public/images/planet.png';
import PlanetOverlayImg from '@/public/images/planet-overlay.svg';
import PlanetTagImg01 from '@/public/images/planet-tag-01.png';
import PlanetTagImg02 from '@/public/images/planet-tag-02.png';
import PlanetTagImg03 from '@/public/images/planet-tag-03.png';
import PlanetTagImg04 from '@/public/images/planet-tag-04.png';
import HeroImage from '@/public/assets/features.png';

export default function FeaturesPlanet() {
  return (
    <section className="relative before:absolute before:inset-0 before:-z-20 before:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-16 text-center md:pb-20">
            <h2 className="text-3xl font-bold text-gray-200 md:text-4xl">
              Why You&apos;ll Love Tabioo
            </h2>
          </div>
          {/* Planet */}
          <div className="pb-16 md:pb-20" data-aos="zoom-y-out">
            <div className="text-center">
              <div className="relative inline-flex rounded-full ">
                <Image
                  src={HeroImage}
                  width={1000}
                  height={1000}
                  alt="Schema"
                  className="rounded-xl"
                />
              </div>
            </div>
          </div>
          {/* Grid */}
          <div className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-3 [&>*]:relative [&>*]:p-6 [&>*]:before:absolute [&>*]:before:bg-gray-800 [&>*]:before:[block-size:100vh] [&>*]:before:[inline-size:1px] [&>*]:before:[inset-block-start:0] [&>*]:before:[inset-inline-start:-1px] [&>*]:after:absolute [&>*]:after:bg-gray-800 [&>*]:after:[block-size:1px] [&>*]:after:[inline-size:100vw] [&>*]:after:[inset-block-start:-1px] [&>*]:after:[inset-inline-start:0] md:[&>*]:p-10">
            <article>
              <h3 className="mb-2 flex items-center space-x-2 font-medium text-gray-200">
                <span>No login required</span>
              </h3>
              <p className="text-[15px] text-gray-400">
                Create schemas effortlessly without logging in. To save and revisit your work,
                simply log in and keep everything secure.
              </p>
            </article>
            <article>
              <h3 className="mb-2 flex items-center space-x-2 font-medium text-gray-200">
                <span>Collaborate with ease</span>
              </h3>
              <p className="text-[15px] text-gray-400">
                Share your schemas with ease by sending a link. Recipients can view or edit the
                schema based on your preferences.
              </p>
            </article>
            <article>
              <h3 className="mb-2 flex items-center space-x-2 font-medium text-gray-200">
                <span>Your schemas are safe</span>
              </h3>
              <p className="text-[15px] text-gray-400">
                Rest assured, all schemas are stored securely, keeping your data safe and protected
                at all times.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
