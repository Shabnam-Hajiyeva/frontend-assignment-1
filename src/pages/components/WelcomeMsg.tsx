type Props = {
  name: string;
};

export default function WelcomeMessage({ name }: Props) {
  return <p>Hello, {name}! Glad you are here </p>;
}