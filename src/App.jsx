import { useCallback, useState } from "react";
import {
  CHALLENGES,
  HEART_RIDDLES,
  MAIN_BG,
  checkTextAnswer,
} from "./data/content.js";
import ChallengeView from "./components/ChallengeView.jsx";
import HiddenHeart, { HeartFlow } from "./components/HiddenHeart.jsx";
import HiddenMessageModal from "./components/HiddenMessageModal.jsx";
import WishesForm from "./components/WishesForm.jsx";
import "./App.css";

const SCREENS = {
  welcome: "welcome",
  play: "play",
  wishes: "wishes",
  done: "done",
};

function initialState() {
  return {
    screen: SCREENS.welcome,
    questionIndex: 0,
    failModal: false,
    heartStep: null,
    heartAnswer: "",
    heartUnlocked: false,
    showHiddenMessage: false,
    heartError: "",
  };
}

export default function App() {
  const [state, setState] = useState(initialState);

  const resetAll = useCallback(() => {
    setState(initialState());
  }, []);

  const startGame = () => {
    setState((s) => ({ ...s, screen: SCREENS.play, questionIndex: 0, failModal: false }));
  };

  const onChallengeCorrect = () => {
    const next = state.questionIndex + 1;
    if (next >= CHALLENGES.length) {
      setState((s) => ({ ...s, screen: SCREENS.wishes, questionIndex: next }));
    } else {
      setState((s) => ({ ...s, questionIndex: next }));
    }
  };

  const onChallengeWrong = () => {
    setState((s) => ({ ...s, failModal: true }));
  };

  const openHeart = () => {
    if (state.heartUnlocked) {
      setState((s) => ({ ...s, showHiddenMessage: true }));
      return;
    }
    setState((s) => ({ ...s, heartStep: 0, heartAnswer: "", heartError: "" }));
  };

  const closeHeart = () => {
    setState((s) => ({ ...s, heartStep: null, heartAnswer: "", heartError: "" }));
  };

  const submitHeartRiddle = () => {
    const riddle = HEART_RIDDLES[state.heartStep];
    if (!checkTextAnswer(state.heartAnswer, riddle.answers)) {
      setState((s) => ({
        ...s,
        heartStep: 0,
        heartAnswer: "",
        heartError: "Wrong secret answer — try both riddles again from the start.",
      }));
      return;
    }
    const nextStep = state.heartStep + 1;
    if (nextStep >= HEART_RIDDLES.length) {
      setState((s) => ({
        ...s,
        heartStep: null,
        heartAnswer: "",
        heartUnlocked: true,
        showHiddenMessage: true,
      }));
    } else {
      setState((s) => ({ ...s, heartStep: nextStep, heartAnswer: "", heartError: "" }));
    }
  };

  const challenge = CHALLENGES[state.questionIndex];
  const heartRiddle =
    state.heartStep !== null && state.heartStep < HEART_RIDDLES.length
      ? HEART_RIDDLES[state.heartStep]
      : null;

  return (
    <div className="app-shell" style={{ backgroundImage: `url(${MAIN_BG})` }}>
      <div className="app-scrim" />

      <main className="app-main">
        {state.screen === SCREENS.welcome && (
          <section className="hero">
            <p className="eyebrow">For my Butter-half</p>
            <h1>Happy 27th Birthday My Dear </h1>
            <p className="lead">
              Get every answer right to reach your wishes. Miss one, and we start over. One special surprise is there, You have to find it. I love you, meri jaan. ❤️
            </p>
            <button type="button" className="btn primary large" onClick={startGame}>
              Start our game
            </button>
          </section>
        )}

        {state.screen === SCREENS.play && challenge && (
          <ChallengeView
            key={challenge.id}
            challenge={challenge}
            index={state.questionIndex}
            total={CHALLENGES.length}
            onCorrect={onChallengeCorrect}
            onWrong={onChallengeWrong}
          />
        )}

        {state.screen === SCREENS.wishes && <WishesForm onDone={() => setState((s) => ({ ...s, screen: SCREENS.done }))} />}

        {state.screen === SCREENS.done && (
          <section className="hero done">
            <h1>You did it, my love</h1>
            <p className="lead">All 27 cleared and your wishes are saved on this device. I love you.</p>
            <button type="button" className="btn ghost" onClick={resetAll}>
              Play again
            </button>
          </section>
        )}
      </main>

      {state.screen !== SCREENS.welcome && <HiddenHeart onDiscover={openHeart} />}

      {state.failModal && (
        <div className="overlay">
          <div className="modal">
            <h2>You better get it right next time!</h2>
            <p>Wrong answer—let’s play from the beginning again. You’ve got this.</p>
            <button type="button" className="btn primary" onClick={resetAll}>
              Play again
            </button>
          </div>
        </div>
      )}

      <HeartFlow
        step={state.heartStep}
        riddle={heartRiddle}
        answer={state.heartAnswer}
        error={state.heartError}
        setAnswer={(v) => setState((s) => ({ ...s, heartAnswer: v, heartError: "" }))}
        onSubmit={submitHeartRiddle}
        onClose={closeHeart}
      />

      {state.showHiddenMessage && (
        <HiddenMessageModal onClose={() => setState((s) => ({ ...s, showHiddenMessage: false }))} />
      )}
    </div>
  );
}
