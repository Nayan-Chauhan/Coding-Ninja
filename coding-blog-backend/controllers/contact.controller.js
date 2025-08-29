import Contact from '../models/contact.schema.js';

// Controller to handle contact form submission
export const submitContactForm = async (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const newSubmission = new Contact({
      name,
      email,
      message,
    });

    await newSubmission.save();

    res.status(201).json({ message: 'Thank you for your message! We will get back to you soon.' });
  } catch (error) {
    console.error('Error saving contact form submission:', error);
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};