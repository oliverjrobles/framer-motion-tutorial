import { motion } from "framer-motion";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <p className="text-lg">
        <span className="text-blue-500 font-bold">BLÅ:</span> sat til at gentage animationen uendeligt med en duration længere tid end de to andre farver. Repeat type er sat til "loop", så den spiller bare om igen når animationen er færdig.
      </p>
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 3,
          repeat: Infinity, // gentag for evigt
          repeatType: "loop",
        }}
        style={{
          width: 150,
          height: 150,
          backgroundColor: "lightblue",
          borderRadius: "10px",
          margin: "0 auto",
        }}
      />
      <p className="text-lg">
        <span className="text-pink-500 font-bold">PINK:</span> Duration sat på lidt kortere tid (1.2s). Gentagelses funktion sat på gentag igen. RepeatType sat på reverse denne gang, så den går frem og tilbage i stedet for at starte animationen om igen fra start.
      </p>
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          width: 150,
          height: 150,
          backgroundColor: "pink",
          margin: "20px auto",
          borderRadius: "10px",
        }}
      />
      <p className="text-lg">
        <span className="text-green-500 font-bold">Grøn:</span> Animationen spejler hele animationens keyframes. Det ligner reverse – men er IKKE det samme. "Mirror" er blevet brugt i denne repeatType.
      </p>
      <motion.div
        initial={{ opacity: 20, x: -100 }}
        animate={{ scale: [1, 1.2, 0.8] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "mirror",
        }}
        style={{
          width: 150,
          height: 150,
          backgroundColor: "lightgreen",
          margin: "20px auto",
          borderRadius: "10px",
        }}
      />
    </div>
  );
}

export default App;
