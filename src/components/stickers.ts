import chat from '../assets/stickers/chat.svg'
import cup from '../assets/stickers/cup.svg'
import cursor from '../assets/stickers/cursor.svg'
import pencil from '../assets/stickers/pencil.svg'
import popsicle from '../assets/stickers/popsicle.svg'
import star from '../assets/stickers/star.svg'

export const stickers = { pencil, cup, chat, popsicle, cursor, star }

export type StickerName = keyof typeof stickers
