import { Metadata } from 'next';
import Image from 'next/image';
import React from 'react';

export const metadata: Metadata = {
  title: 'How to create a schema with Tabioo',
  description: 'A database schema design tool.'
};

const HowToCreateASchema = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-32 ">
      <div className="my-20">
        <h1 className="heading-1">1. How to create a table?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step 1:</h3>
              <p>Click the add table button in the toolbar.</p>
            </div>
            <Image src={'/tutorial/add-table-1.png'} alt="Add table" height={500} width={500} />
          </div>

          <div>
            <div className="my-4">
              <h3 className="font-bold">Step 2:</h3>
              <p>A dialog with an input field will pop up. Type in your table name and hit save.</p>
            </div>
            <Image src={'/tutorial/add-table-2.png'} alt="Add table" height={500} width={500} />
          </div>
        </div>
      </div>

      <div className="my-20">
        <h1 className="heading-1">2. How to delete a table?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step</h3>
              <p>
                Right click in the table head (which has the name), a menu with an option to delete
                the table pops up.
              </p>
            </div>
            <Image src={'/tutorial/delete-table.png'} alt="Add table" height={500} width={500} />
          </div>
        </div>
      </div>
      <div className="my-20">
        <h1 className="heading-1">3. How to change the table name?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step:</h3>
              <p>
                Left click on the table name and inline editable input field will display. Hit enter
                to save your table name.
              </p>
              <p>
                <b>Note: This is how you change the field name as well.</b>
              </p>
            </div>
            <Image
              src={'/tutorial/change-table-name.png'}
              alt="Add table"
              height={500}
              width={500}
            />
          </div>
        </div>
      </div>

      <div className="my-20">
        <h1 className="heading-1">4. How to add fields to a table?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step 1:</h3>
              <p>Click on the &quot;Add field&quot; button</p>
            </div>
            <Image
              src={'/tutorial/add-field-to-table-1.png'}
              alt="Add table"
              height={500}
              width={500}
            />
          </div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step:</h3>
              <p>
                In in this popup dialog, type your field name and select a field type and hit
                &quot;Add field&quot; button
              </p>
            </div>
            <Image
              src={'/tutorial/add-field-to-table-2.png'}
              alt="Add table"
              height={500}
              width={500}
            />
          </div>
        </div>
      </div>

      <div className="my-20">
        <h1 className="heading-1">5. How to delete a field in a table?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step:</h3>
              <p>
                Right click on the field type of the field you want to delete. A context menu pops
                up, hit the delete option.
              </p>
            </div>
            <Image
              src={'/tutorial/how-to-delete-a-field.png'}
              alt="Add table"
              height={500}
              width={500}
            />
          </div>
        </div>
      </div>

      <div className="my-20">
        <h1 className="heading-1">6. How to add a foreign key from one field to another?</h1>

        <div>
          <div className="my-4">
            <div>
              <h3 className="font-bold">Step:</h3>
              <p>
                Right click on a field type in the table that will be referencing, a context menu
                pops up. Choose the &quot;Add foreign key&quot; option.
              </p>
              <p>
                A dialog pops up. Choose which field you want to reference in any other table in the
                schema.
              </p>
            </div>
            <Image
              src={'/tutorial/how-to-delete-a-field.png'}
              alt="Add table"
              height={500}
              width={500}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowToCreateASchema;
