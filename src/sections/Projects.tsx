import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useRef} from "react";
import {projects} from "../constants/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);

  const title = useRef(null);

  useGSAP(() => {
    const projects = [
      project1Ref.current,
      project2Ref.current,
      project3Ref.current
    ];

    projects.forEach((card, index) => {
      gsap.fromTo(
        card,
        {y: 50, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {trigger: card}
        }
      );
    });

    gsap.fromTo(
      title.current,
      {opacity: 0},
      {
        opacity: 1,
        duration: 1,
        delay: 0.4,
        scrollTrigger: {trigger: title.current}
      }
    );
  }, []);

  return (
    <section id="projects" className="app-showcase mt-8 md:mt-0">
      <div className="w-full">
        <h1
          className="font-semibold md:text-5xl text-3xl text-center mb-6 md:mb-10"
          ref={title}
        >
          Projects I Have Shipped
        </h1>

        <div className="showcaselayout">
          <div className="first-project-wrapper" ref={project1Ref}>
            <a href={projects.ttRealEstate.url}>
              <div className="image-wrapper card-border rounded-lg p-4 md:p-4 lg:p-8">
                <img
                  src={projects.ttRealEstate.thumbnailPath}
                  alt={projects.ttRealEstate.name}
                />
              </div>
            </a>

            <div className="text-content">
              <h2 className="text-center">{projects.ttRealEstate.name}</h2>
            </div>

            <p className="mt-1 text-lg">{projects.ttRealEstate.description}</p>
          </div>

          <div className="project-list-wrapper">
            <div className="project" ref={project2Ref}>
              <a href={projects.cryptoApp.url}>
                <div className="image-wrapper card-border rounded-lg p-4 md:p-4 lg:p-8">
                  <img
                    src={projects.cryptoApp.thumbnailPath}
                    alt={projects.cryptoApp.name}
                  />
                </div>
              </a>

              <div>
                <h2 className="text-center">{projects.cryptoApp.name}</h2>

                <p className="mt-1 text-lg">{projects.cryptoApp.description}</p>
              </div>
            </div>

            <div className="project" ref={project3Ref}>
              <a href={projects.narutoStorm2WebDebug.url}>
                <div className="image-wrapper card-border rounded-lg p-4 md:p-4 lg:p-8 ">
                  <img
                    src={projects.narutoStorm2WebDebug.thumbnailPath}
                    alt={projects.narutoStorm2WebDebug.name}
                  />
                </div>
              </a>

              <div>
                <h2 className="text-center">
                  {projects.narutoStorm2WebDebug.name}
                </h2>
                <p className="mt-1 text-lg">
                  {projects.narutoStorm2WebDebug.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
