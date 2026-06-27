import { useAuth, useUser } from "@clerk/clerk-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { syncedUser } from "../services/userService";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import useReveal from "../hook/useReveal";

const features = [
  "Biblical Foundation",
  "Experienced Instructors",
  "Certificate Program",
  "Spiritual Growth",
];

const programs = [
  {
    title: "Basic Leadership Training Course (BLTC)",
    description:
      "This Course focuses on the basic and foundational or grassroot level of knowledge in Leadership. The Course is a 2months Training with intense teaching on  the basis of leadership. It proves to turn you from a born leader to a well trained leader.",
  },

  {
    title: "Advance Leadership Training Course (ALTC)",
    description:
      "This Course focuses on advancing your leadership knowledge and enabling you to prove to indeed become a true leader ministerially and generally. ",
  },

  {
    title: "Diploma In Leadership  Training (DLT)",
    description:
      "This focuses on bringing out the hidden Leadership potentials in you and enabling you to discover that you have what it takes to become a better leader.",
  },
  {
    title: "Bsc On Leadership Training (BLT)",
    description:
      "This prepares you to become a certified leader globally with all the required standard and techniques needed to stand out as a leader.",
  },
];

const Home = () => {
  const { getToken } = useAuth();

  const { user } = useUser();
  const [, setDbUser] = useState(null);

  const titleRef = useRef();
  const descriptionRef = useRef();
  const imageRef = useRef();
  const applyRef = useRef();
  const learnRef = useRef();

  const whyChooseUs = useReveal();
  const ourProgram = useReveal();
  const cta = useReveal();

  useEffect(() => {
    const syncCurrentUser = async () => {
      try {
        const token = await getToken();

        const syncUser = await syncedUser(token, {
          email: user.primaryEmailAddress?.emailAddress,
          firstName: user.firstName,
          lastName: user.lastName,
        });
        // console.log(syncUser);

        setDbUser(syncUser);
      } catch (error) {
        console.log(error);
      }
    };

    if (user) {
      syncCurrentUser();
    }
  }, [user, getToken]);

  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
    });

    gsap.from(descriptionRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.4,
    });

    gsap.from(imageRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.2,
    });
    gsap.from(applyRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.2,
    });
    gsap.from(learnRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.4,
    });
  });

  return (
    <>
      <section className="min-h-[90vh] py-6 flex items-center">
        <div className="max-w-6xl mx-auto px-6">
          <div className=" w-full md:flex justify-center gap-6 items-center">
            <div className="md:w-[70%]">
              <h1 className="text-6xl font-bold mb-6" ref={titleRef}>
                Deepen Your Knowledge of
                <br />
                God's Word Join our Bible School today.
              </h1>

              <p className="text-lg text-gray-600 mb-8" ref={descriptionRef}>
                Join our Bible School today and prepare for a life of ministry,
                leadership, and spiritual growth.
              </p>
            </div>
            <div className="md:w-[90%]">
              <img
                ref={imageRef}
                src="/study.png"
                alt="hero-image"
                className="w-full md:rounded-b-full"
              />
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/student-registration"
              className="bg-black text-white px-6 py-3 rounded-lg"
              ref={applyRef}
            >
              Apply Now
            </Link>

            <Link
              to="/about"
              className="border px-6 py-3 rounded-lg"
              ref={learnRef}
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className=""></div>
      </section>
      <section className="py-20 bg-gray-50" ref={whyChooseUs}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature} className="border rounded-lg p-6 bg-white">
                <h3 className="font-semibold">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20" ref={ourProgram}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Programs</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program) => (
              <div key={program.title} className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold">{program.title}</h3>

                <p className="mt-3 text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-black text-white" ref={cta}>
        <div className="text-center">
          <h2 className="text-4xl font-bold">Ready to Begin Your Journey?</h2>

          <p className="mt-4">Apply today and start growing in God's Word.</p>

          <Link
            to="/student-registration"
            className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-lg"
          >
            Apply Today
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
