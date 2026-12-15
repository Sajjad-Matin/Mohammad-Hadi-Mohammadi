# Dynamic Design Studio

hey this is the current design of a multimedia designer I want to redesing it and add some moving backgrounds with some 3d effects make the UI best

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://spectral-graphics-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2fc7c01b-3c9a-4d02-b661-ea209d218aa3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact form setup

The contact form sends messages through [EmailJS](https://www.emailjs.com/). Create an EmailJS email service and template, then add these values to `.env.local` in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Configure the EmailJS template to use `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, and `{{message}}`. Restart the development server after adding or changing environment variables. For deployment, add the same variables to your hosting provider's environment settings.
