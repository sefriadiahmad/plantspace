import { HttpResponse, http } from 'msw'

import database from '../../db.json'

export const handlers = [
  http.get('*/api/products', () => HttpResponse.json(database.products)),
  http.get('*/api/products/:id', ({ params }) => {
    const product = database.products.find(({ id }) => id === params.id)
    return product ? HttpResponse.json(product) : new HttpResponse(null, { status: 404 })
  }),
]
