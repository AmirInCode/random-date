import { useRef, useState } from "react";
import ButtonSelect from "../components/ButtonSelect";

import IdeasSection from "../components/IdeasSection";

const Home = () => {

    const [mood, setMood] = useState('رمانتیک')
    const [cost, setCost] = useState('کم هزینه')
    const [showIdeas, setShowIdeas] = useState(false);

     const timerRef = useRef(null);

  const handleShowIdeas = () => {
    // اگر تایمر قبلی وجود دارد، پاکش کن
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setShowIdeas(true);

    timerRef.current = setTimeout(() => {
      setShowIdeas(false);
      timerRef.current = null;
    }, 4000);
  };

    return (

        <main className="space-y-6 flex-1">
            <section className="space-y-6 bg-[#FFFCFA]/60 backdrop-blur p-5 rounded-2xl border border-gray-500/60">
                <div>
                    <div className="text-sm font-bold text-foreground/80 mb-3">
                        حال و هوا
                    </div>
                    <div className="flex flex-wrap gap-2">

                        <ButtonSelect title={"رمانتیک"} icon={'💕'} mood={mood} setMood={setMood} />

                        <ButtonSelect title={"ماجراجویانه "} icon={'🏔️'} mood={mood} setMood={setMood} />

                        <ButtonSelect title={"آروم و دنج"} icon={'😌'} mood={mood} setMood={setMood} />

                        <ButtonSelect title={"شاد و پرانرژی"} icon={'🎉'} mood={mood} setMood={setMood} />

                    </div>
                </div>
                <div>
                    <div className="text-sm font-bold text-foreground/80 mb-3">
                        بودجه
                    </div>
                    <div className="flex flex-wrap gap-2">

                        <ButtonSelect title={'رایگان'} icon={'🆓'} mood={cost} setMood={setCost} />

                        <ButtonSelect title={'کم هزینه'} icon={'💸'} mood={cost} setMood={setCost} />

                        <ButtonSelect title={'متوسط'} icon={'💰'} mood={cost} setMood={setCost} />

                        <ButtonSelect title={'لاکچری'} icon={'✨'} mood={cost} setMood={setCost} />


                    </div>
                </div>
            </section>

            <button
                type="button"
                className="w-full rounded-2xl py-4 px-6 text-lg font-bold transition-all bg-primary text-primary-foreground shadow-warm hover:brightness-110 active:scale-[0.98] disabled:opacity-80 disabled:cursor-wait animate-pulse-glow"
                onClick={handleShowIdeas}>
                🎲 بزن بریم! ایده بده
            </button>

            {showIdeas && (
                <IdeasSection />
            )}

            
        </main>
    );
}

export default Home;