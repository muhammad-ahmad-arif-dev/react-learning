import axios from 'axios';
import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router';
import userEvent from '@testing-library/user-event';
import { PaymentSummary } from './PaymentSummary';

vi.mock('axios');

describe('PaymentSummary', () => {

  let loadCart;
  let paymentSummary;
  let user;

  beforeEach(() => {
    loadCart = vi.fn();

    paymentSummary = {
      "totalItems": 3,
      "productCostCents": 4275,
      "shippingCostCents": 499,
      "totalCostBeforeTaxCents": 4774,
      "taxCents": 477,
      "totalCostCents": 5251
    };

    user = userEvent.setup();

  })

  it('checks details', () => {

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );

    //I did check the solution of this exercise while solving it as it was difficult

    //first method of checking text
    expect(
      within(screen.getByTestId('payment-summary-product-cost')).getByText('$42.75')
    ).toBeInTheDocument();

    //second method of checking text
    expect(
      screen.getByTestId('payment-summary-shipping-cost')
    ).toHaveTextContent('$4.99');

    expect(
      screen.getByTestId('payment-summary-total-before-tax')
    ).toHaveTextContent('$47.74');

    expect(
      screen.getByTestId('payment-summary-estimated-tax')
    ).toHaveTextContent('$4.77');

    expect(
      screen.getByTestId('payment-summary-total-cost')
    ).toHaveTextContent('$52.51');
 
  })

  it('places an order', async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>
    };

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');

  });


});