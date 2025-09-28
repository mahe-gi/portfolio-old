"use client";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { User, MailIcon, ArrowRightIcon, MessageSquare } from "lucide-react";

const Form = () => {
  return (
    <form className="flex flex-col gap-y-4">
      {/* input */}
      <div className="relative flex items-center">
        <Input type="name" id="name" placeholder="Your Name" className="pr-12" />
        <User className="absolute right-4 text-blue-600" size={20} />
      </div>
      {/* email */}
      <div className="relative flex items-center">
        <Input type="email" id="email" placeholder="Your Email" className="pr-12" />
        <MailIcon className="absolute right-4 text-blue-600" size={20} />
      </div>
      {/* textarea */}

      <div className="relative flex items-center">
        <Textarea placeholder="Type Your Message Here.." className="pr-12 min-h-[120px]" />
        <MessageSquare className="absolute top-4 right-4 text-blue-600" size={20} />
      </div>

      <Button className="flex items-center gap-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
        Let's Talk
        <ArrowRightIcon size={20} />
      </Button>
    </form>
  );
};

export default Form;
