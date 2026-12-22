import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Baby, Heart, Dumbbell, Star, Euro, CreditCard, Activity, Bone, Hand } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselApi } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import cabinet10 from "@/assets/cabinet-10.jpg";
import cabinet11 from "@/assets/cabinet-11.jpg";
import cabinet12 from "@/assets/cabinet-12.jpg";
import aaronPhoto from "@/assets/aaron-zitoun.jpg";
import pregnantWoman from "@/assets/pregnant-woman.jpg";
import baby from "@/assets/baby.jpg";
import athlete from "@/assets/athlete.jpg";
import lombaire from "@/assets/douleur-lombaire.jpg";
import cervicale from "@/assets/douleur-cervicale.jpg";
import epaule from "@/assets/douleur-epaule.jpg";
import Seo from "@/components/Seo";
import googleLogo from "@/assets/logo-google.png";

// Images du carrousel de l'accueil : ajouter les suivantes ici.
const heroImages = [
  { src: cabinet12, alt: "Salle d'attente lumineuse du cabinet d'ostéopathie à Pantin" },
  { src: cabinet11, alt: "Table de consultation de la salle de soin" },
  { src: cabinet10, alt: "Porte de la salle de soin d'Aaron Zitoun" },
];

const Home = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [testimonialApi, setTestimonialApi] = useState<CarouselApi>();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  useEffect(() => {
    if (!testimonialApi) return;

    setCurrentTestimonial(testimonialApi.selectedScrollSnap());

    testimonialApi.on("select", () => {
      setCurrentTestimonial(testimonialApi.selectedScrollSnap());
    });
  }, [testimonialApi]);

  const patientTypes = [
    {
      icon: Baby,
      title: "Nourrissons",
      description: "Suivi doux dès les premières semaines",
      image: baby,
      link: "/osteopathie",
    },
    {
      icon: Heart,
      title: "Femme enceinte",
      description: "Accompagnement pendant la grossesse",
      image: pregnantWoman,
      position: "50% 5%",
      link: "/osteopathie",
    },
    {
      icon: Dumbbell,
      title: "Sportifs",
      description: "Performance et prévention des blessures",
      image: athlete,
      position: "50% 5%",
      link: "/osteopathie",
    },
    {
      icon: Activity,
      title: "Douleur lombaire",
      image: lombaire,
      description: "Lombalgie, sciatique, blocages du bas du dos",
      link: "/osteopathie",
    },
    {
      icon: Bone,
      title: "Douleur cervicale",
      image: cervicale,
      position: "50% 40%",
      description: "Cervicalgie, torticolis, tensions de la nuque",
      link: "/osteopathie",
    },
    {
      icon: Hand,
      title: "Douleur d'épaule",
      image: epaule,
      position: "50% 30%",
      description: "Tendinites, raideurs, douleurs de l'épaule",
      link: "/osteopathie",
    },
  ];

  const testimonials = [
    {
      text: "Cela faisait longtemps que mes douleurs au niveau des omoplates revenaient régulièrement. Après ma consultation, je n’ai plus aucune douleur ! Ostéopathe à l’écoute, professionnel et efficace. Je recommande vivement, vous pouvez y aller les yeux fermés ! 😊",
      author: "Levana Aflalou",
    },
    {
      text: "La séance c’est super bien passer, le fait qu’il se déplace à domicile aussi est un vrai plus !",
      author: "Warren Cius",
    },
    {
      text: "Mr Zitoun est un incroyable praticien et a réussi là où nombre de ses confrères ont échoués. Diagnostique rapide et précis, explication claires et des qualités d’écoute indiscutable transforment chaque séance en un moment très apprécié et aboutissant en un soulagement et une récupération de mobilité instantanée. Je recommande Mr Zitoun ++++",
      author: "DanyDanGarfield",
    },
    {
      text: "Super ostéopathe!!!! J'avais un mal de dos depuis 2 mois qui ne passait pas malgré des séances de kiné. Dès la première séance, la douleur s'est estompée et a complètement disparu dès la 2 ème séance. Je recommande vraiment !!!",
      author: "Raphil AI",
    },
    {
      text: "Aaron a vraiment des mains magiques ! Je suis venu pour de grosses douleurs lombaires et il a réussi à me soulager en une séance. En plus d’être très compétent, il est à l’écoute, prend le temps d’expliquer ce qu’il fait et met tout de suite en confiance. On sent qu’il aime son métier et ça fait toute la différence. Je le recommande à 100 %, vous pouvez y aller les yeux fermés. Merci encore Aaron !",
      author: "David",
    },
  ];


  return (
    <div className="min-h-screen">
      <Seo
        title="Aaron Zitoun | Ostéopathe D.O. à Pantin "
        description="Soulagement des douleurs, suivi grossesse, nourrissons, sportifs. Prise de RDV en ligne au 11 Rue Etienne Marcel, Pantin."
        path="/"
        schemaMarkup={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Aaron Zitoun – Ostéopathe D.O.",
          image: (import.meta.env.VITE_OG_IMAGE as string),
          url: (import.meta.env.VITE_SITE_URL as string),
          telephone: "+33682607666",
          address: {
            "@type": "PostalAddress",
            streetAddress: "11 Rue Etienne Marcel",
            addressLocality: "Pantin",
            postalCode: "93500",
            addressCountry: "FR",
          },
          openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: "Monday" }],
        }}
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/20 overflow-hidden">
        <div className="container-custom section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/20 rounded-full text-sm font-medium text-primary border border-primary/20 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300">
                Ostéopathe D.O.
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Aaron Zitoun,
                <br />
                <span className="text-primary">Ostéopathe D.O.</span>
                <br />à Pantin
              </h1>
              <p className="text-lg md:text-xl font-medium">
                Douleurs cervicales, lombaires, musculosquelettiques et accompagnement du sportif.
              </p>
              <p className="text-lg text-muted-foreground">
                Une prise en charge personnalisée basée sur l’écoute, l’examen clinique et des techniques adaptées à votre situation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://www.doctolib.fr/osteopathe/pantin/aaron-zitoun" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-lg">
                    Prendre RDV en ligne
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
                <a href="tel:+33682607666">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg">
                    RDV à domicile
                  </Button>
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                📍 11 Rue Etienne Marcel, 93500 Pantin
              </p>
            </div>
            <div className="relative">
              <Carousel opts={{ loop: true }} plugins={[Autoplay({ delay: 4000 })]}>
                <CarouselContent>
                  {heroImages.map((img) => (
                    <CarouselItem key={img.src}>
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                        loading="lazy"
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
                <p className="font-semibold text-primary mb-1">Diplômé de l'EOP Paris</p>
                <p className="text-sm text-muted-foreground">
                  Formation agréée par le Ministère de la Santé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pour Qui Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pour Qui ?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              L'ostéopathie s'adresse à tous, du nourrisson au senior, pour soulager et prévenir les douleurs du
              quotidien.
            </p>
          </div>

          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 3000 })]}
            className="w-full"
          >
            <CarouselContent>
              {patientTypes.map((type, index) => (
                <CarouselItem key={index} className="basis-full md:basis-1/3">
                  <Link to={type.link}>
                    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden h-full">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={type.image}
                          alt={type.title}
                          style={{ objectPosition: type.position }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <type.icon className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                          {type.title}
                        </h3>
                        <p className="text-muted-foreground">{type.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {patientTypes.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  current === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
                aria-label={`Aller à la slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Voir plus button */}
          <div className="flex justify-center mt-8">
            <Link to="/osteopathie">
              <Button size="lg" variant="outline" className="group">
                Voir plus
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mon Approche Section */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={aaronPhoto}
                alt="Aaron Zitoun, ostéopathe diplômé D.O."
                className="rounded-2xl w-[80%] aspect-[3/4] object-cover object-[50%_80%]"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Mon Approche</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  En tant qu'ostéopathe diplômé D.O., ma mission est de vous accompagner vers un mieux-être durable en
                  identifiant et traitant les causes profondes de vos douleurs, et non uniquement les symptômes.
                </p>
                <p className="text-lg leading-relaxed">
                  Mon approche repose sur trois piliers fondamentaux : <strong>l'écoute attentive</strong> de vos
                  besoins, une <strong>vision globale</strong> du corps humain où tout est interconnecté, et
                  l'utilisation de <strong>techniques douces et adaptées</strong> à chaque patient.
                </p>
                <p className="text-lg leading-relaxed">
                  Je crois profondément que chaque corps possède une capacité naturelle d'auto-guérison. Mon rôle est de
                  lever les blocages et restrictions qui empêchent cette régulation optimale, en respectant toujours
                  votre confort et vos limites.
                </p>
              </div>
              <Link to="/parcours">
                <Button size="lg" variant="outline" className="group mt-8">
                  En savoir plus
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Prix Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Tarif de la consultation</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 border-primary">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                    <Euro className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">En semaine</h3>
                  <div className="text-5xl font-bold text-primary">70€</div>
                </CardContent>
              </Card>
              <Card className="border-2 border-accent">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                    <Euro className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Dimanche et jours fériés</h3>
                  <div className="text-5xl font-bold text-accent">80€</div>
                </CardContent>
              </Card>
            </div>
            <Card className="bg-secondary/30 border-none mt-8">
              <CardContent className="p-8">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Moyens de Paiement Acceptés
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  {["Carte Bancaire", "Chèque", "Espèces"].map((m) => (
                    <div key={m} className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{m}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4 italic">
                  Le règlement s'effectue à la fin de chaque séance. Une facture vous sera remise pour votre mutuelle.
                </p>
              </CardContent>
            </Card>
            <div className="flex justify-center mt-8">
              <Link to="/tarifs">
                <Button size="lg" variant="outline" className="group">
                  Remboursement mutuelle
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Témoignages</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              La confiance de mes patients est ma plus belle récompense
            </p>
          </div>
          <Carousel
            setApi={setTestimonialApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5000,
              }),
            ]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/3">
                  <Card className="bg-gradient-to-br from-primary/5 to-secondary/10 h-full">
                    <CardContent className="p-8 h-full flex flex-col">
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic mb-6 text-lg flex-grow">"{testimonial.text}"</p>
                      <div className="border-t pt-4">
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">Avis Google</p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => testimonialApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
                aria-label={`Aller au témoignage ${index + 1}`}
              />
            ))}
          </div>

          {/* Google Reviews CTA */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              <img
                src={googleLogo}
                alt="Google"
                className="h-5 w-5"
                loading="lazy"
              />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="ml-2 text-sm text-muted-foreground">5,0 sur 5 · 76 avis</span>
            </div>
            <a
              href="https://www.google.com/search?q=aaron+zitoun+osteopathe+pantin+avis"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Voir les avis Google
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Localisation Section */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Localisation & Accès</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cabinet facilement accessible au cœur de Pantin
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Adresse</h3>
                    <p className="text-muted-foreground">11 Rue Etienne Marcel, 93500 Pantin</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Téléphone</h3>
                    <a href="tel:+33682607666" className="text-primary hover:underline">
                      06 82 60 76 66
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Horaires</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>En semaine : 9h00 - 19h30</p>
                      <p>Dimanche : 9h30 - 14h00</p>
                      <p className="text-sm italic mt-2">Sur rendez-vous uniquement</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Accès</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>🚇 <strong>Métro :</strong> Hoche (ligne 5)</p>
                      <p>🚌 <strong>Bus :</strong> Ligne 330 - Etienne Marcel - Cornet</p>
                      <p>🚗 <strong>Voiture :</strong> Stationnement possible à proximité</p>
                      <p>♿️ <strong>PMR : Rez de chaussée :</strong> Entrée accessible PMR</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="rounded-xl overflow-hidden shadow-xl h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2623.0957!2d2.4042!3d48.8959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66c4f!2s11+Rue+Etienne+Marcel%2C+93500+Pantin!5e0!3m2!1sen!2sfr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à prendre soin de vous ?</h2>
          <p className="text-xl mb-8 opacity-90">Prenez rendez-vous en ligne ou contactez le cabinet directement</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://www.doctolib.fr/osteopathe/pantin/aaron-zitoun" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg">
                Prendre RDV en ligne
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="tel:+33682607666">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-lg bg-white/10 hover:bg-white/20 border-white text-white"
              >
                06 82 60 76 66
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
