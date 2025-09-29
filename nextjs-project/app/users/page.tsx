interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}

const Userpage =async () => {

    const data = await fetch("https://jsonplaceholder.org/users")
    const users: User[] = await data.json();

  return (
    <>
    <h1>Users</h1>
    <ul> 
    {users.map((user) => (
      <li key={user.id}>{user.id}: {user.firstname}: {user.lastname}: {user.email}</li>
    ))}
    </ul>
    </>
  );
};

export default Userpage;