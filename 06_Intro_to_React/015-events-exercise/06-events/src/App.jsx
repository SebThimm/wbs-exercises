const App = () => {
  // ─── Step 1: Click event ───────────────────────────────────────────
  const handleClick = () => {
    return alert('optional message');
  };

  // ─── Step 2: Change event ──────────────────────────────────────────
  const handleChange = (e) => {
    const value = e.target.value;
    console.log(value);
    if (value === 'secretcodeunlocked') return alert('secret message');
  };

  // ─── Step 3: Submit event ──────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    const button = e.target.elements.submitBtn;
    button.disabled = true;

    const name = e.target.elements.name.value.trim();
    const email = e.target.elements.email.value.trim();
    const message = e.target.elements.message.value.trim();

    const fail = (failMessage) => {
      button.disabled = false;
      return alert(failMessage);
    };

    if (name === '') return fail('Please enter your name!');
    if (name.length < 2) return fail('Please enter your full name!');
    if (email === '') return fail('Please enter your email!');
    if (!email.includes('@')) return fail('Please enter a valid email!');
    if (message === '') return fail('Please enter a message!');
    if (message.length < 5) return fail('Message must be at least 5 characters long!');

    console.log({ name, email, message });
    e.target.reset();

    setTimeout(() => {button.disabled = false;}, 3000);

    return alert('Thanks for completing the survey!');
  };

  return (
    <div>
      <h1>Events</h1>

      <section>
        <h2>Click event</h2>
        <button onClick={handleClick}>Button</button>
      </section>

      <section>
        <h2>Change event</h2>
        <label htmlFor='secret'>
          Input code here:
        </label>
        <input id='secret' type='text' onChange={handleChange}/>
      </section>

      <section>
        <h2>Survey</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor='name'>Name:</label>
          <input id='name' name='name' type='text' />
          <label htmlFor='email'>Email:</label>
          <input id='email' name='email' type='text' />
          <label htmlFor='message'>Message:</label>
          <textarea id='message' name='message'></textarea>
          <button name='submitBtn'>Submit</button>
        </form>
      </section>
    </div>
  );
};

export default App;
