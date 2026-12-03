import { useInView } from "react-intersection-observer";

const FadeIn = ({ children }) => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`fade-in ${inView ? "show" : ""}`}
    >
      {children}
    </div>
  );
};

export default FadeIn;