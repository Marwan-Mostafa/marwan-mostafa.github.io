import { getLabel } from "./comparison/comparisonHelpers.js";

export function ProductAdditionalInfo(product) {

    const specs = product.specs ?? {};

    const rows = [];

    Object.values(specs).forEach(section => {

        Object.entries(section).forEach(([key, value]) => {

            rows.push(`
        <tr class="border-b">

          <td
            class="py-3 px-4 font-medium capitalize text-ink">

            ${getLabel(key)}

          </td>

          <td
            class="py-3 px-4 text-muted">

            ${value}

          </td>

        </tr>
      `);

        });

    });

    return `

    <div class="max-w-5xl mx-auto overflow-x-auto">

      <table class="w-full border-collapse">

        <thead>

          <tr class="bg-sand">

            <th class="text-start px-4 py-4">

              Attribute

            </th>

            <th class="text-start px-4 py-4">

              Details

            </th>

          </tr>

        </thead>

        <tbody>

          ${rows.join("")}

        </tbody>

      </table>

    </div>

  `;
}