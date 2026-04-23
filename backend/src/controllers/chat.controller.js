export const getAnswer = (req, res) => {
  const key = req.body?.key?.trim();
  console.log('KEY RECEIVED:', key);
  const answers = {
    about: [
      'TRAGANA UNITED is an industrial trading company specialized in heavy equipment.',
      'We import and export professional machines for construction and transport sectors.',
      'Our mission is to deliver reliable industrial solutions worldwide.',
      'We work with trusted global manufacturers and premium machine brands.',
      'Performance, durability, and technical expertise define our company.',
      '[SCROLL:about]',
    ],

    services: [
      'TRAGANA UNITED is an industrial trading company specialized in heavy equipment.',
      'We import and export professional machines for construction and transport sectors.',
      'Our mission is to deliver reliable industrial solutions worldwide.',
      'We work with trusted global manufacturers and premium machine brands.',
      'Performance, durability, and technical expertise define our company.',
      '[SCROLL:services]',
    ],

    products: [
      'We supply a wide range of heavy machines:',
      'Excavators • Loaders • Trucks • Construction equipment',
      'Every machine is inspected and meets international standards.',
      'We focus on durability, power, and long-term reliability.',
      'Request a quote and receive professional assistance.',
      '[SCROLL:products]',
    ],

    contact: [
      'Contact TRAGANA UNITED for machines or industrial solutions.',
      'Our team responds quickly with professional guidance.',
      'Send your request and receive a tailored offer.',
      'We operate internationally and support global clients.',
      '[SCROLL:contact]',
    ],
  };

  if (!key || !answers[key]) {
    console.log('⚠️ fallback triggered, key =', key);

    return res.json({
      answer: ['Sorry, I didn’t catch that.', 'Please choose a question below 👇'],
    });
  }

  res.json({ answer: answers[key] });
};
