import { MailIcon, HomeIcon, PhoneCall, User, MessageSquare, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <section className="section bg-gradient-to-br from-white via-blue-50/30 to-blue-100/20">
      <div className="container-modern">
        <div className="grid xl:grid-cols-2 pt-12 xl:h-[480px] mb-6 xl:mb-24">
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-x-4 text-blue-600 text-lg mb-4">
              <span className="w-[30px] h-[2px] bg-blue-600"></span>
              Say Hello 👋
            </div>
            <h1 className="text-display-2xl text-blue-900 mb-8">Let's Work Together.</h1>
            <p className="text-body-lg max-w-[400px] text-gray-600">
              Have a project in mind? Let's discuss how we can bring your ideas to life.
            </p>
          </div>
          <div className="hidden xl:flex w-full bg-contact_illustration_light bg-contain bg-top bg-no-repeat"></div>
        </div>

        <div>
          <div className="grid xl:grid-cols-2 mb-24 xl:mb-32">
            <div className="flex flex-col gap-y-4 xl:gap-y-14 mb-12 xl:mb-24 text-base xl:text-lg">
              <div className="flex items-center gap-x-8">
                <MailIcon size={18} className="text-blue-600" />
                <div className="text-gray-700">Ch Mahesh.dev@gmail.com</div>
              </div>
              <div className="flex items-center gap-x-8">
                <HomeIcon size={18} className="text-blue-600" />
                <div className="text-gray-700">Hyderabad, Telangana</div>
              </div>
              <div className="flex items-center gap-x-8">
                <PhoneCall size={18} className="text-blue-600" />
                <div className="text-gray-700">+91-9908835692</div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form className="flex flex-col gap-y-4">
                <div className="relative flex items-center">
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="h-12 w-full rounded-lg border border-blue-200 bg-white px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                  />
                  <User className="absolute right-4 text-blue-600" size={20} />
                </div>
                <div className="relative flex items-center">
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    className="h-12 w-full rounded-lg border border-blue-200 bg-white px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                  />
                  <MailIcon className="absolute right-4 text-blue-600" size={20} />
                </div>
                <div className="relative">
                  <textarea 
                    placeholder="Type Your Message Here.."
                    className="min-h-[120px] w-full rounded-lg border border-blue-200 bg-white px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12 resize-none"
                  />
                  <MessageSquare className="absolute top-4 right-4 text-blue-600" size={20} />
                </div>
                <button 
                  type="submit"
                  className="flex items-center gap-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
                >
                  Let's Talk
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
