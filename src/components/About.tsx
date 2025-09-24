import { CheckCircle, Heart, Shield, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Cuidado Personalizado",
      description:
        "Cada paciente é único. Desenvolvemos planos de tratamento personalizados para suas necessidades específicas.",
    },
    {
      icon: Shield,
      title: "Segurança e Qualidade",
      description:
        "Utilizamos apenas equipamentos certificados e seguimos os mais rigorosos protocolos de segurança.",
    },
    {
      icon: Users,
      title: "Equipe Especializada",
      description:
        "Nossa equipe é formada por profissionais altamente qualificados e constantemente atualizados.",
    },
  ];

  const achievements = [
    "Mais de 15 anos de experiência",
    "Certificações internacionais",
    "Tecnologia de ponta",
    "Mais de 2000 pacientes satisfeitos",
    "Resultados comprovados",
    "Atendimento humanizado",
  ];

  return (
    <section
      id="about"
      className="section-padding bg-gradient-to-b from-background to-muted/30"
    >
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Sobre a Clínica RV
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              A Clínica RV nasceu da paixão por realçar a beleza natural de cada
              pessoa. Com mais de uma década de experiência, oferecemos
              tratamentos estéticos avançados em um ambiente acolhedor e
              profissional.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa missão é proporcionar resultados excepcionais através de
              tecnologia de ponta, profissionais especializados e um atendimento
              verdadeiramente personalizado para cada paciente.
            </p>

            {/* Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Values Cards */}
          <div className="space-y-6 animate-slide-in-right">
            {values.map((value, index) => (
              <Card
                key={index}
                className="card-elegant hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-playfair font-semibold text-primary mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 pt-16 border-t border-border/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl font-playfair font-bold text-primary mb-2">
                15+
              </div>
              <div className="text-muted-foreground">Anos de Experiência</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl font-playfair font-bold text-primary mb-2">
                2000+
              </div>
              <div className="text-muted-foreground">Pacientes Atendidos</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="text-4xl font-playfair font-bold text-primary mb-2">
                95%
              </div>
              <div className="text-muted-foreground">Taxa de Satisfação</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="text-4xl font-playfair font-bold text-primary mb-2">
                50+
              </div>
              <div className="text-muted-foreground">
                Tratamentos Oferecidos
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
