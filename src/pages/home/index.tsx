import Profile from "./components/Profile";
import Stats from "./components/Stats";
import Showcase from "./components/Showcase";
import MyExperience from "./components/MyExperience";
import MyStacks from "./components/MyStacks";

type Props = {};
export default function index({}: Props) {
  return (
    <div className="flex flex-col items-center justify-center md:border border-t-0 border-b-0 md:border-neutral-650 ">
      <div className="flex flex-col justify-center ap-25 w-full sm:w-[80%] sm:max-w-187.5 h-min p-5 md:py-20 relative overflow-visible flex-none gap-8">
        <Profile />
        <Stats />
        <Showcase />
        <MyExperience />
        <MyStacks />
      </div>
    </div>
  );
}
