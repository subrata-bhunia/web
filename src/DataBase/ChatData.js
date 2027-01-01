const Cdata = [
  {
    id: '1',
    message: 'Hi! I’m Subrata’s portfolio assistant. What would you like to explore?',
    trigger: '2',
  },
  {
    id: '2',
    options: [
      {
        value: '1',
        label: 'Services',
        trigger: 'services',
      },
      {
        value: '2',
        label: 'Projects',
        trigger: 'projects',
      },
      {
        value: '3',
        label: 'About Subrata',
        trigger: 'about',
      },
      {
        value: '4',
        label: 'Contact',
        trigger: 'contact',
      },
    ],
  },
  {
    id: 'services',
    message: 'I build responsive websites and modern interfaces. My services include frontend development, UI/UX design, and full-stack foundations.',
    trigger: 'continue',
  },
  {
    id: 'projects',
    message: 'The portfolio includes web applications, UI/UX work, and community-focused builds. Visit the Services and Skills pages for more detail.',
    trigger: 'continue',
  },
  {
    id: 'about',
    message: 'Subrata is a web and app developer who enjoys turning ideas into clear, approachable digital experiences.',
    trigger: 'continue',
  },
  {
    id: 'contact',
    message: 'The best way to start a project is by email: contact.sbhunia@gmail.com',
    trigger: 'continue',
  },
  {
    id: 'continue',
    options: [
      {
        value: '1',
        label: 'Ask about another topic',
        trigger: '2',
      },
      {
        value: '2',
        label: 'Finish',
        trigger: 'bye',
      },
    ],
  },
  {
    id: 'bye',
    message: 'Thanks for stopping by! Have a great day.',
    end: true,
  },
];

export default Cdata;
