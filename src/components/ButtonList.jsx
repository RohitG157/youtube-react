import Button from "./Button";

const ButtonList = () => {
  return (
    <div className="mt-2 mb-4 mx-4 w-screen flex overflow-x-auto whitespace-nowrap">
      <Button title={"All"} selected={true} />
      <Button title={"Music"} selected={false} />
      <Button title={"Ranveer Singh"} selected={false} />
      <Button title={"Tom Holland"} selected={false} />
      <Button title={"Live"} selected={false} />
      <Button title={"Arijit Singh"} selected={false} />
    </div>
  );
};

export default ButtonList;
