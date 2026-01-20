import Lottie from "lottie-react";
import Button from "@components/ui/Button";
import handWave from "@assets/lottie/handWave.json";
import PixelTransitionImage from "@components/motion/PixelTransition";

import profileData from "@data/profile";

function Profile() {
  return (
    <div aria-label="profile">
      <div className="flex flex-row justify-evenly">
        <PixelTransitionImage
          src={profileData.profileImage}
          width={256}
          height={256}
          duration={700}
          className="rounded-xl shadow-lg"
        />
        <div className="flex flex-col space-y-5">
          <div className="space-y-2">
            <span className="text-neutral-300 text-xl font-semibold flex flex-row gap-1 ">
              <Lottie
                animationData={handWave}
                height={20}
                width={10}
                className="size-7"
              />
              Hello I Am
            </span>
            <h2 className="text-white text-3xl font-bold">
              {profileData.name}
            </h2>
          </div>
          <p className="text-neutral-300 text-lg font-medium max-w-md">
            {profileData.description}
          </p>
          <div aria-label="social links" className="flex flex-row gap-6">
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
