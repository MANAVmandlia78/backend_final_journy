import React from 'react'

import {
  Button,
  Label,
  TextInput,
  Textarea,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow
} from "flowbite-react";

const Enquiry = () => {
  return (
    <div className='p-4'>

      <h1 className='text-[40px] text-center py-6 font-bold'>
        User Enquiry
      </h1>

      <div className='grid grid-cols-[30%_auto] gap-6'>

        {/* Left Form Section */}

        <div className='bg-gray-200 p-4 rounded'>

          <h2 className='text-[20px] font-bold'>
            Enquiry Form
          </h2>

          <form action="">

            <div className='py-3'>
              <Label htmlFor="name" value="Your Name" />

              <TextInput
                type="text"
                placeholder="Enter Your Name"
                required
              />
            </div>

            <div className='py-3'>
              <Label htmlFor="email" value="Your Email" />

              <TextInput
                type="email"
                placeholder="Enter Your Email"
                required
              />
            </div>

            <div className='py-3'>
              <Label htmlFor="phone" value="Your Phone" />

              <TextInput
                type="text"
                placeholder="Enter Your Phone"
                required
              />
            </div>

            <div className='py-3'>
              <Label htmlFor="message" value="Your Message" />

              <Textarea
                placeholder="Message..."
                required
                rows={4}
              />
            </div>

            <div className='py-3'>
              <Button type="submit" className='w-full'>
                Save
              </Button>
            </div>

          </form>

        </div>

        {/* Right Table Section */}

        <div className='bg-gray-100 p-4 rounded'>

          <h2 className='text-[20px] font-bold mb-4'>
            Enquiry Data
          </h2>

          <Table striped>

            <TableHead>

              <TableRow>

                <TableHeadCell>Sr No</TableHeadCell>
                <TableHeadCell>Name</TableHeadCell>
                <TableHeadCell>Email</TableHeadCell>
                <TableHeadCell>Phone</TableHeadCell>
                <TableHeadCell>Message</TableHeadCell>

              </TableRow>

            </TableHead>

            <TableBody className="divide-y">

              <TableRow>

                <TableCell>1</TableCell>
                <TableCell>Manav</TableCell>
                <TableCell>manav@gmail.com</TableCell>
                <TableCell>9876543210</TableCell>
                <TableCell>Hello</TableCell>

              </TableRow>

            </TableBody>

          </Table>

        </div>

      </div>

    </div>
  )
}

export default Enquiry

