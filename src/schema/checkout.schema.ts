import * as zod from 'zod'




export const checkOutSchema = zod.object({
    details:zod.string('details must be string').nonempty('name is required'),
    phone:zod.string('phonr must be string').nonempty('phone is required').regex(/^(\+2)?01[0125][0-9]{8}$/, 'phone must be egyption , country code is required'),
    city:zod.string('city must be string').nonempty('city is reqiured')
})



export type CheckoutType = zod.infer< typeof checkOutSchema >