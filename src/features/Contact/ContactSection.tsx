"use client";
import { Badge } from "@/components/Badge/Badge";
import { Button } from "@/components/Button/Button";
import { Input, TextArea } from "@/components/Input/Input";
import {
  InstagramLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";
import React, { FormEvent } from "react";

const ContactSection = () => {
  const handleSubmitForm = (e: FormEvent) => {
    e.preventDefault();
  };
  return (
    <div className="container mx-auto py-20 2xl:px-30 px-5 bg-primary-black text-white rounded-xl">
      <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-16 2xl:gap-[100px]">
        <div className="flex flex-col gap-12 w-full">
          <div className="space-y-5">
            <Badge label="Contact" theme="dark" />
            <h2 className="text-5xl font-medium leading-14">Get in touch</h2>
            <p>
              For any inquiries or to explore your vision further, we invite you
              to contact our professional team using the details provided below.
            </p>
          </div>
          <div className="space-y-7 pb-6 border-b border-b-zinc-800">
            <div>
              <span>Office</span>
              <p>150 Old Park Ln, London W1K 1QZ</p>
            </div>
            <div>
              <span>Email</span>
              <p>hello@refit.com</p>
            </div>
            <div>
              <span>Telephone</span>
              <p>07716 534984</p>
            </div>
          </div>
          <div className="space-y-4">
            <h6>Follow us</h6>
            <div className="flex items-center gap-3">
              <span>
                <InstagramLogoIcon size={24} />
              </span>
              <span>
                <TiktokLogoIcon size={24} />
              </span>
              <span>
                <XLogoIcon size={24} />
              </span>
            </div>
          </div>
        </div>
        <form
          className="w-full h-full bg-white rounded-xl p-5 space-y-5 text-primary-black"
          onSubmit={handleSubmitForm}
        >
          <Input name="name" label="Name" placeholder="John Smith" isRequired />
          <Input
            type="email"
            name="email"
            label="Email"
            placeholder="johnsmith@gmail.com"
            isRequired
          />
          <Input
            name="phone_number"
            label="Phone Number"
            placeholder="+44789 123456"
          />
          <TextArea
            name="message"
            label="Message"
            placeholder="Hello, I'd like to enquire about..."
            isRequired
          />
          <Button
            type="submit"
            className="text-center w-full bg-primary-black text-white py-3 px-4 disabled:bg-zinc-500"
          >
            Send Message
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;
