import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

const useReveal = () => {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.from(ref.current, {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",

      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  });

  return ref;
};

export default useReveal;
