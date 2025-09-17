type FooterContactProps = {
  type: string;
  info: string | number;
};

export const FooterContact = ({ type, info }: FooterContactProps) => {
  return (
    <div className="flex items-center gap-[12px]">
      <h3>
        {type}
        <p>{info}</p>
      </h3>
    </div>
  );
};
