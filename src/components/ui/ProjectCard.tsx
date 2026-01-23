import Button from "./Button";

type Props = {
  title: string;
  image: string;
  link: string;
  description: string;
  tags: string[];
};
function ProjectCard({ title, image, link, description, tags }: Props) {
  return (
    <div className="p-2 lg:pr-4 flex flex-col lg:flex-row gap-2 sm:gap-5 bg-neutral-900 rounded-xl border border-neutral-700">
      <div className="rounded-xl flex overflow-hidden lg:w-120 object-cover">
        <img className="object-cover" src={image} alt={title} />
      </div>
      <div className="text-white p-3 lg:py-3 gap-4 flex flex-col">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-bold">{title}</h2>
          <Button icon="link" url={link}>
            Github
          </Button>
        </div>
        <div className="flex flex-wrap flex-row xs:justify-normal justify-between xs:gap-8 text-neutral-300 xs:text-base text-sm  font-semibold py-3 border-t border-b border-neutral-750 text-nowrap">
          <li className="list-none">{tags[0]}</li>
          <li className="xs:list-disc list-none">{tags[1]}</li>
          <li className="xs:list-disc list-none">{tags[2]}</li>
        </div>
        <p className="text-neutral-300 font-medium xs:text-base text-sm ">
          {description}
        </p>
      </div>
    </div>
  );
}
export default ProjectCard;
