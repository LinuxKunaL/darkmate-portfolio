import Lottie from "lottie-react";
import handWave from "@assets/lottie/handWave.json";
import SplitTest from "@components/motion/SplitTest";
import PixelTransitionImage from "@components/motion/PixelTransition";
import Button from "@components/ui/Button";
import SectionReveal from "@components/motion/SectionReveal";
import profileData from "@data/profile";
import Parallax from "@components/motion/Parallax";

function Profile() {
  return (
    <SectionReveal delay={0.1}>
      <div aria-label="profile" className="relative">
        <div className="flex md:flex-row flex-col items-center md:items-start justify-evenly gap-8 md:gap-12">
          <Parallax offset={30} className="flex flex-col gap-6 items-center">
            <div className="avatar-glow p-1 rounded-2xl">
              <PixelTransitionImage
                src={profileData.profileImage}
                duration={700}
                className="rounded-xl shadow-2xl size-40 md:size-64 object-cover border border-white/10"
              />
            </div>
            <div className="flex flex-row gap-3 md:hidden">
               <Button
                icon="github"
                className="flex-1"
                url={profileData.github}
                variant="accent"
              >
                GITHUB
              </Button>
              <Button
                icon="linkedin"
                className="flex-1"
                url={profileData.linkedin}
              >
                LINKEDIN
              </Button>
            </div>
          </Parallax>

          <div className="flex flex-col gap-6 text-center md:text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-2 text-white/70 font-bold tracking-widest text-sm uppercase">
                <Lottie
                  animationData={handWave}
                  className="size-6"
                />
                Greetings, I am
              </div>
              
              <Parallax offset={-40} className="relative">
                <SplitTest
                  text={profileData.name}
                  className="text-white text-5xl md:text-7xl font-black tracking-tighter leading-none"
                  delay={40}
                  duration={1}
                  ease="power4.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 50, rotateX: -90 }}
                  to={{ opacity: 1, y: 0, rotateX: 0 }}
                  textAlign="center"
                />
                <div className="absolute -bottom-2 left-0 w-24 h-1.5 bg-white/20 rounded-full md:block hidden"></div>
              </Parallax>
            </div>

            <Parallax offset={-20}>
              <p className="text-neutral-300 text-base md:text-xl font-medium max-w-xl leading-relaxed">
                {profileData.description}
              </p>
            </Parallax>

            <div
              aria-label="social links"
              className="md:flex hidden flex-row gap-4 mt-2"
            >
              <Button
                icon="github"
                className="flex-1 min-w-[140px]"
                url={profileData.github}
                variant="accent"
                isDecryptedText
              >
                GITHUB
              </Button>
              <Button
                icon="linkedin"
                className="flex-1 min-w-[140px]"
                url={profileData.linkedin}
                isDecryptedText
              >
                LINKEDIN
              </Button>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

export default Profile;
