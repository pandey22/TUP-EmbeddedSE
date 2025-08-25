import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
  {/* Contract Embedded Software Engineers On-Demand */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Users className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">Contract Embedded Software Engineers On-Demand</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Augment your team with experienced engineers to meet tight program deadlines.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Software development for flight control and avionics systems</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Integration and debugging of safety-critical software modules</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">DO-178C and ARINC-653 compliance documentation and verification</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Rapid issue resolution during system integration and certification phases</span>
    </div>
  </div>
</div>

{/* End-to-End Embedded Software Solutions */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Settings className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">End-to-End Embedded Software Solutions</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Comprehensive services for aerospace-grade embedded systems.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Software architecture design for real-time applications</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Development of board support packages (BSP) and device drivers</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Hardware-software integration testing and fault-tolerant design</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Validation and verification aligned with aerospace safety requirements</span>
    </div>
  </div> 
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;