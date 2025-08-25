import { useState } from "react";
import { Building, Rocket, Shield, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
const projects = [
  {
    icon: Plane,
    client: "Lockheed Martin",
    project: "Embedded Software for Advanced Flight Control Systems",
    description: "Delivered safety-critical flight control software meeting DO-178C Level A standards.",
    fullDetails: {
      problem: "Lockheed Martin needed embedded flight control software that could handle multiple redundant control loops and meet stringent certification requirements under DO-178C Level A.",
      solution: "Developed deterministic real-time control algorithms, integrated redundancy logic, and created comprehensive V&V documentation. Collaborated closely with hardware teams for integration testing.",
      impact: "Enabled reliable and safe flight control in all operating conditions, achieving certification on schedule without major non-compliance findings.",
      tools: "C/C++, VxWorks, Green Hills MULTI, DO-178C certification framework"
    }
  },
  {
    icon: Rocket,
    client: "Blue Origin",
    project: "Real-Time Software for Launch Vehicle Avionics",
    description: "Engineered fault-tolerant avionics software for reusable spacecraft systems.",
    fullDetails: {
      problem: "Blue Origin required real-time embedded software for avionics systems capable of handling dynamic mission profiles with redundancy and fault recovery under extreme conditions.",
      solution: "Designed and implemented avionics control software with priority-based scheduling and health-monitoring features. Validated software through hardware-in-the-loop (HIL) simulation for mission-critical reliability.",
      impact: "Improved launch system safety and achieved flawless performance during multiple test flights.",
      tools: "C, VxWorks RTOS, ARINC-653, Wind River Workbench"
    }
  },
  {
    icon: Shield,
    client: "Raytheon",
    project: "Embedded Control for Advanced Defense Mission Systems",
    description: "Developed software for real-time data acquisition and processing in defense applications.",
    fullDetails: {
      problem: "Raytheon needed embedded software for mission systems to process real-time data feeds under stringent safety and timing constraints.",
      solution: "Implemented low-latency embedded applications with optimized interrupt handling and integrated redundancy logic for fail-safe operation. Conducted rigorous verification against DO-178C standards.",
      impact: "Enhanced system responsiveness and reliability, ensuring uninterrupted mission performance in the field.",
      tools: "C/C++, Integrity RTOS, MIL-STD-1553 protocol, Lauterbach debuggers"
    }
  },
  {
    icon: Shield,
    client: "Collins Aerospace",
    project: "Partitioned Avionics Software for Multi-Core Systems",
    description: "Delivered ARINC-653 compliant software for avionics platforms with mixed-criticality applications.",
    fullDetails: {
      problem: "Collins Aerospace required a software platform supporting multiple applications with strict partitioning for safety-critical avionics systems.",
      solution: "Developed ARINC-653 compliant partitions, configured scheduling tables, and implemented inter-partition communication with full safety compliance.",
      impact: "Enabled secure and deterministic operation of avionics software with seamless integration into multi-core hardware platforms.",
      tools: "C, ARINC-653 RTOS, FACE architecture, Green Hills tools"
    }
  }
];


  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;