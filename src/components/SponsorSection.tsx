import { MessageSquareQuote, GraduationCap, Heart, Zap, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const qa = [
  {
    q: "Do you think this game is useful for learning English?",
    a: "Yes, I believe this project has strong potential. It addresses a real problem — students often struggle with memorizing vocabulary using traditional methods. By introducing interactivity, the game makes learning more engaging and potentially more effective.",
  },
  {
    q: "What features do you find most valuable?",
    a: "The most valuable features are the quiz system and the sorting activity. These require active participation from the user, which is much more effective for learning than passive reading. The immediate feedback is also important because it reinforces learning.",
  },
  {
    q: "What would make this project worth supporting?",
    a: "For me, the project would be worth supporting if it demonstrates clear educational impact. This means it should not only be engaging, but also help users actually improve their vocabulary over time. Simplicity and usability are also key factors.",
  },
  {
    q: "Who do you think is the target audience?",
    a: "I think the main target audience is beginner-level English learners, particularly younger students. However, with further development, it could also be useful for a wider audience.",
  },
  {
    q: "What would you improve?",
    a: "I would recommend improving the visual design to make it more appealing and game-like. In addition, expanding the number of categories and vocabulary would increase its educational value. Adding pronunciation or audio features would significantly enhance the learning experience.",
  },
];

const insights = [
  { icon: GraduationCap, text: "Educational value must come first — games should teach, not just entertain." },
  { icon: Heart, text: "Simplicity is key — children need intuitive interfaces they can navigate alone." },
  { icon: Zap, text: "Real impact happens when learning feels like play, not homework." },
];

const SponsorSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 bg-muted/50" id="sponsor">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold font-display text-center mb-4 text-foreground">
          Sponsor Interview
        </h2>
        <p className="text-center text-muted-foreground text-lg mb-16">
          Insights from our project sponsor
        </p>

        {/* Sponsor card */}
        <div className="bg-card rounded-2xl p-8 md:p-10 shadow-card mb-8">
          <div className="flex items-center gap-5 mb-6">
            <img
              src="/sponsor-abay.jpg"
              alt="Abay Nurpeissov"
              className="w-20 h-20 rounded-full object-cover shadow-md border-2 border-primary/20"
              style={{ objectPosition: "center 20%" }}
            />
            <div>
              <p className="font-bold font-display text-foreground text-lg">Abay Nurpeissov</p>
              <p className="text-sm text-primary font-semibold">Frontend Developer</p>
            </div>
          </div>

          <MessageSquareQuote className="h-8 w-8 text-primary mb-4" />

          <div className="space-y-3">
            {qa.map((item, i) => (
              <div key={i} className="border border-border rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-muted/50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-semibold font-display text-foreground text-sm pr-4">{item.q}</span>
                  {openIndex === i
                    ? <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                    : <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />}
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-4 text-muted-foreground text-sm leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Feedback summary */}
        <div className="bg-card rounded-2xl p-8 shadow-card mb-10">
          <h3 className="text-xl font-bold font-display text-foreground mb-4">Feedback Summary</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            The sponsor confirmed that our project addresses a real problem — the lack of engaging methods for learning vocabulary. Interactive features like quizzes and sorting activities were highlighted as the strongest mechanics.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Areas for improvement included visual design, content depth, and measurable learning outcomes.
          </p>
          <h4 className="font-bold font-display text-foreground mb-3">Based on this feedback, we plan to:</h4>
          <ul className="space-y-2">
            {[
              "Improve the UI/UX design to make the game more visually appealing",
              "Expand vocabulary categories to increase content depth",
              "Add pronunciation features to support better language learning",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                <span className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Insight cards */}
        <div className="grid sm:grid-cols-3 gap-6">
          {insights.map((item, i) => (
            <div key={i} className="bg-card rounded-xl p-6 shadow-card text-center">
              <item.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorSection;
