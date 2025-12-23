import { useState } from "react";
import { next, prev, reset, updateRating, useGameStore } from "./model";
import { STEPS } from "./steps";
import type { Tip } from "./types";
import { Button, Input, Modal, Select, ConfigProvider, theme } from "antd";
import "./app.css";

import styles from "./styles.module.css";

const REWARD_POINTS: Record<(typeof STEPS)[0]["dificulty"], number> = {
  easy: 5,
  medium: 7,
  hard: 10,
};

const DIFICULTY = {
  easy: "Легкий",
  medium: "Средний",
  hard: "Сложный",
};

const ReModal = ({
  isOpen,
  setIsOpen,
  score,
}: {
  score: number;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const ratings = useGameStore((s) => s.ratings);

  const [nameFromInput, setNameFromInput] = useState<string | null>(null);
  const [nameFromSelect, setNameFromSelect] = useState<string | null>(null);

  const handleSetScore = () => {
    if (nameFromInput) {
      updateRating(nameFromInput, score);
      return;
    }
    if (nameFromSelect) {
      updateRating(nameFromSelect, score);
      return;
    }
  };

  return (
    <Modal
      closable={{ "aria-label": "Custom Close Button" }}
      open={isOpen}
      onOk={() => {
        handleSetScore();
        setIsOpen(false);
      }}
      okText="Начислить баллы"
      onCancel={() => setIsOpen(false)}
      okButtonProps={{ disabled: !nameFromInput && !nameFromSelect }}
    >
      <div className={styles.modalWrapper}>
        <Input title="имя" onChange={(e) => setNameFromInput(e.target.value)} />

        <Select
          options={ratings.map((r) => ({ label: r.name, value: r.name }))}
          onSelect={(e) =>
            setNameFromSelect(ratings.find((r) => r.name === e)?.name || null)
          }
        />
      </div>
    </Modal>
  );
};

const TipCard = ({
  t,
  incReward,
}: {
  t: Tip;
  incReward: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const { type, title, cost, content } = t;
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.tipCard}>
      <Button
        onClick={() => {
          setIsOpen(true);
          if (!isOpen) {
            incReward((prev) => prev - cost);
          }
        }}
      >
        {title + " (" + cost + ")"}
      </Button>
      {isOpen && (
        <div>
          {type === "text" ? (
            <p>{content}</p>
          ) : (
            <img
              src={content}
              alt={title}
              style={{ maxWidth: "900px", minWidth: "900px" }}
            />
          )}
        </div>
      )}
    </div>
  );
};

const QuestionCard = () => {
  const step = useGameStore((s) => s.step);

  const [isAnswerOpen, setIsAnswerOpen] = useState(false);
  const [isRewardOpen, setIsRewardOpen] = useState(false);

  const { answer, dificulty, id, question, tips } = STEPS[step];
  const [award, setAward] = useState(REWARD_POINTS[dificulty]);
  if (!STEPS[step]) return <div>Игра окончена!</div>;

  return (
    <div key={id} className={styles.questionContainer}>
      <div className={styles.params}>
        <p>
          Вопрос {step} из {STEPS.length - 1}
        </p>
        <Button
          onClick={() => {
            setIsAnswerOpen(true);
          }}
          type="primary"
        >
          Ответ
        </Button>
      </div>
      <h1>{question}</h1>
      <div className={styles.params}>
        <p>
          Сложность: <p className={styles[dificulty]}>{DIFICULTY[dificulty]}</p>
        </p>
        <p>Баллы за правильный ответ: {award}</p>
      </div>

      {tips.map((t) => (
        <TipCard key={t.title} t={t} incReward={setAward} />
      ))}
      <Modal
        closable={{ "aria-label": "Custom Close Button" }}
        open={isAnswerOpen}
        onOk={() => {
          next();
          setIsAnswerOpen(false);
        }}
        okText="Следующий вопрос"
        okButtonProps={{ disabled: step > STEPS.length - 2 }}
        onCancel={() => setIsAnswerOpen(false)}
        width={650}
      >
        <div className={styles.modalWrapper}>
          <h1>{answer.title}</h1>
          <img
            src={answer.img}
            alt={answer.title}
            style={{ maxWidth: "600px", minWidth: "600px" }}
          />
          <Button onClick={() => setIsRewardOpen(true)} type="primary">
            Добавить баллы
          </Button>
          <ReModal
            isOpen={isRewardOpen}
            setIsOpen={setIsRewardOpen}
            score={award}
          />
        </div>
      </Modal>
    </div>
  );
};

const Rating = () => {
  const ratings = useGameStore((s) => s.ratings);

  return (
    <div className={styles.ratingWrapper}>
      <h2>Рейтинг игроков</h2>
      <ul>
        {ratings
          .sort((a, b) => b.score - a.score)
          .map(({ name, score }) => (
            <li key={name}>
              <span onClick={() => updateRating(name, -1)}>{name}</span>:{" "}
              <span onClick={() => updateRating(name, 1)}>{score}</span>
            </li>
          ))}
      </ul>
    </div>
  );
};

const ProgressBar = () => {
  const step = useGameStore((s) => s.step) - 1;
  const totalSteps = STEPS.length;

  const progressPercentage = (step / totalSteps) * 100;

  return (
    <div className={styles.progressBarContainer}>
      <div
        className={styles.progressBarFill}
        style={{ width: `${progressPercentage}%` }}
      ></div>
    </div>
  );
};

const Controls = () => {
  const step = useGameStore((s) => s.step);

  return (
    <div className={styles.controls}>
      <Button onClick={reset}>Сбросить игру</Button>
      <div>
        <Button onClick={prev} disabled={step === 0}>
          Назад
        </Button>
        <Button onClick={next} disabled={step === STEPS.length - 1}>
          Вперед
        </Button>
      </div>
    </div>
  );
};

function App() {
  const step = useGameStore((s) => s.step);

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: "#2e7d32", // green
          colorSuccess: "#2e7d32",
          colorError: "#c62828",
          colorWarning: "#ffd54f",
          colorInfo: "#8ecae6",
          borderRadius: 8,
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
          colorBgBase: "#0f1214",
          colorTextBase: "#f7f7f8",
          colorBgContainer: "#1a1d21",
        },
        components: {
          Button: {
            colorPrimary: "#b71c1c",
            colorPrimaryHover: "#c62828",
            colorPrimaryActive: "#8e0000",
            defaultBorderColor: "#b83b3b",
          },
          Modal: {
            headerBg: "#13161a",
            titleColor: "#f7f7f8",
            contentBg: "#1a1d21",
          },
          Input: {
            activeBorderColor: "#ffd54f",
            hoverBorderColor: "#ffd54f",
          },
          Select: {
            activeBorderColor: "#ffd54f",
            hoverBorderColor: "#ffd54f",
          },
        },
      }}
    >
      <div className={styles.wrapper}>
        <Controls />
        <ProgressBar />
        <QuestionCard key={step} />
        <Rating />
      </div>
    </ConfigProvider>
  );
}

export default App;
