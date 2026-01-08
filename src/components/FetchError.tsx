type FetchErrorProps = {
  message: string;
};

export default function FetchError({ message }: FetchErrorProps) {
  return (
    <p className="error">
      <span>⛔</span> {message}
    </p>
  );
}
