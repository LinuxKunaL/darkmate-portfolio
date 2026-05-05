import Button from "./Button";
import Badge from "./Badge";
import Parallax from "@components/motion/Parallax";

type Props = {
  title: string;
  image: string;
  link: string;
  description: string;
  tags: string[];
};
function ProjectCard({ title, image, link, description, tags }: Props) {
  return (
    <div className="p-3 lg:p-4 flex flex-col lg:flex-row gap-5 glass-card rounded-2xl project-card group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 blur-3xl rounded-full"></div>
      
      <div className="rounded-xl flex overflow-hidden aspect-video lg:h-auto lg:w-64 xl:w-80 border border-neutral-800 group-hover:border-white/10 transition-colors duration-500 relative">
        <Parallax offset={15} className="size-full">
          <img className="w-full h-[120%] object-cover object-top group-hover:scale-105 transition-transform duration-700" src={image} alt={title} />
        </Parallax>
      </div>

      <div className="text-white flex flex-col flex-1 gap-4">
        <div className="flex flex-row justify-between items-start">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-black tracking-tight group-hover:text-white transition-all duration-300">{title}</h2>
            <div className="flex flex-wrap gap-2 mt-1">
              {tags.map((tag, i) => (
                <Badge key={i} variant="accent" className="text-[10px] uppercase tracking-widest px-2 py-0">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <Button icon="github" url={link} variant="accent" className="size-11 !p-0 rounded-full shadow-lg shadow-white/5 flex items-center justify-center"/>
        </div>

        <div className="h-[1px] w-full bg-gradient-to-r from-neutral-800 via-neutral-700/50 to-neutral-800"></div>
        
        <p className="text-neutral-400 font-medium text-sm sm:text-base leading-relaxed">
          {description}
        </p>

        <div className="mt-auto pt-2">
          <Button 
            url={link} 
            icon="arrow-top-right" 
            iconPlace="after"
            className="w-fit text-xs px-4 py-1.5 border-white/10 text-neutral-300 hover:text-white"
          >
            VIEW CASE STUDY
          </Button>
        </div>
      </div>
    </div>
  );
}
export default ProjectCard;
