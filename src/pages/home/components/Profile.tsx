import Lottie from "lottie-react";
import Button from "@components/ui/Button";
import handWave from "@assets/lottie/handWave.json";
import PixelTransitionImage from "@components/motion/PixelTransition";
import SplitTest from "@components/motion/SplitTest";

import profileData from "@data/profile";

function Profile() {
  return (
    <div aria-label="profile">
      <div className="flex md:flex-row flex-col justify-evenly gap-5">
        <div className="flex flex-row gap-4 items-center">
          <PixelTransitionImage
            src={profileData.profileImage}
            duration={700}
            className="rounded-xl shadow-lg size-30 md:size-64"
          />
          <div className="space-y-2 md:hidden block">
            <span className="text-neutral-300 text-xl font-semibold flex flex-row gap-1 ">
              <Lottie
                animationData={handWave}
                height={20}
                width={10}
                className="size-7"
              />
              Hello I Am
            </span>
            <SplitTest
              text={profileData.name}
              className="text-white text-3xl font-bold"
              delay={50}
              duration={1.25}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              textAlign="center"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="space-y-2 md:block hidden">
            <span className="text-neutral-300 text-xl font-semibold flex flex-row gap-1 ">
              <Lottie
                animationData={handWave}
                height={20}
                width={10}
                className="size-7"
              />
              Hello I Am
            </span>
            <SplitTest
              text={profileData.name}
              className="text-white text-3xl font-bold"
              delay={50}
              duration={1.25}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              textAlign="center"
            />
          </div>
          <p className="text-neutral-300 md:text-lg font-medium max-w-md">
            {profileData.description}
          </p>
          <div
            aria-label="social links"
            className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-4"
          >
            <Button
              icon="github"
              className="flex-1 font-light"
              url={profileData.github}
              isDecryptedText
            >
              GITHUB
            </Button>
            <Button
              icon="linkedin"
              className="flex-1"
              url={profileData.linkedin}
              isDecryptedText
            >
              LINKEDIN
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profile;
