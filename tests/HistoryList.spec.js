import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import HistoryList from '../src/components/HistoryList.vue'

describe('HistoryList component', () => {
    it('renders history items', () => {
        const wrapper = mount(HistoryList, {
            props: {
                items: [
                    {
                        id: 1,
                        name: 'Борщ український',
                        category: 'Супи',
                        price: 120,
                        viewedAt: '2026-01-01T10:00:00.000Z'
                    }
                ],
                canRestore: false
            },
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        expect(wrapper.text()).toContain('Борщ український')
        expect(wrapper.text()).toContain('Супи')
        expect(wrapper.text()).toContain('120 грн')
    })

    it('emits clear event after clicking clear button', async () => {
        const wrapper = mount(HistoryList, {
            props: {
                items: [
                    {
                        id: 1,
                        name: 'Борщ український',
                        category: 'Супи',
                        price: 120,
                        viewedAt: '2026-01-01T10:00:00.000Z'
                    }
                ],
                canRestore: true
            },
            global: {
                stubs: {
                    RouterLink: RouterLinkStub
                }
            }
        })

        await wrapper.find('[data-test="clear-history"]').trigger('click')

        expect(wrapper.emitted('clear')).toHaveLength(1)
    })
})