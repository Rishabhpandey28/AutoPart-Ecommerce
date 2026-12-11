export const playOrderSuccessSound = () => {
  const audio = new Audio("/sounds/message_notification.mp3");

  audio.volume = 0.7;

  audio.play().catch((error) => {
    console.error("Sound playback failed:", error);
  });
};