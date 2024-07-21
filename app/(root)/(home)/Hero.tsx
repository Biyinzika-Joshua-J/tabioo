import Image from 'next/image';
import PageIllustration from './page-illustration';
import Avatar01 from '@/public/images/avatar-01.jpg';
import Avatar02 from '@/public/images/avatar-02.jpg';
import Avatar03 from '@/public/images/avatar-03.jpg';
import Avatar04 from '@/public/images/avatar-04.jpg';
import Avatar05 from '@/public/images/avatar-05.jpg';
import Avatar06 from '@/public/images/avatar-06.jpg';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import HeroImage from '@/public/assets/hero-image.png';

export default function HeroHome() {
  return (
    <section className="relative">
      {/*<PageIllustration />*/}

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-12 pt-32 md:pb-20 md:pt-40">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="mb-6 border-y text-5xl font-bold [border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1] md:text-6xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              Database schema design <br className="max-lg:hidden" />
              without the sweat
            </h1>
            <div className="mx-auto max-w-3xl">
              <p className="mb-8 text-lg text-gray-700" data-aos="zoom-y-out" data-aos-delay={300}>
                Simple is a modern website builder powered by AI that changes how companies create
                user interfaces together.
              </p>
              <div className="relative before:absolute before:inset-0 before:border-y before:[border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1]">
                <div
                  className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center space-x-4"
                  data-aos="zoom-y-out"
                  data-aos-delay={450}
                >
                  <Button variant={'outline'} asChild className="z-50">
                    <Link href="/dashboard">Get started</Link>
                  </Button>
                  <Button asChild className="z-50">
                    <Link href="/">Watch demo</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          {/* Hero image */}
          <div className="mx-auto max-w-3xl" data-aos="zoom-y-out" data-aos-delay={600}>
            <div className="relative aspect-video rounded-2xl bg-primary px-5 py-3 shadow-xl before:pointer-events-none before:absolute before:-inset-5 before:border-y before:[border-image:linear-gradient(to_right,transparent,theme(colors.slate.300/.8),transparent)1] after:absolute after:-inset-5 after:-z-10 after:border-x after:[border-image:linear-gradient(to_bottom,transparent,theme(colors.slate.300/.8),transparent)1]">
              <div className="relative mb-8 flex items-center justify-between before:block before:h-[9px] before:w-[41px] before:bg-[length:16px_9px] before:[background-image:radial-gradient(circle_at_4.5px_4.5px,_theme(colors.gray.600)_4.5px,_transparent_0)] after:w-[41px]">
                <Link href={'/schema'} target="_blank">
                  <span className="text-[13px] font-medium text-white">
                    https://tabioo.com/schema
                  </span>
                </Link>
              </div>
              <div className="">
                <Image
                  src={HeroImage}
                  alt="Hero image showing a schema"
                  height={1000}
                  width={1000}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
