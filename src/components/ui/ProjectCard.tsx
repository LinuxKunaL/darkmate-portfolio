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
    <div className="p-2 pr-4 flex flex-row gap-5 bg-neutral-900 rounded-xl border border-neutral-700">
      <div className="rounded-xl flex overflow-hidden w-120">
        <img className="size-full" src={image} alt={title} />
      </div>
      <div className="text-white py-3 gap-4 flex flex-col">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-2xl font-bold">{title}</h2>
          <Button icon="link" url={link}>
            Github
          </Button>
        </div>
        <div className="flex flex-row gap-8 text-neutral-300 font-semibold py-3 border-t border-b border-neutral-750">
          <li className="list-none">{tags[0]}</li>
          <li>{tags[1]}</li>
          <li>{tags[2]}</li>
        </div>
        <p className="text-neutral-300 font-medium">{description}</p>
      </div>
    </div>
  );
}
export default ProjectCard;
