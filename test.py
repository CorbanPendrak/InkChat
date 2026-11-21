import string

enc = "fegdeogdgecoeocgcgchcfcffccfca"
LOWERCASE_OFFSET = ord("a")
ALPHABET = string.ascii_lowercase[:16]

def b16_encode(plain):
    enc = ""
    for c in plain:
            binary = "{0:08b}".format(ord(c))
            enc += ALPHABET[int(binary[:4], 2)]
            enc += ALPHABET[int(binary[4:], 2)]
    return enc

def b16_decode(cipher):
    plain = ""
    for i in range(0, len(cipher), 2):
            if cipher[i] not in ALPHABET or cipher[i+1] not in ALPHABET:
                    continue
            binary1 = "{0:04b}".format(ALPHABET.index(cipher[i]))
            binary2 = "{0:04b}".format(ALPHABET.index(cipher[i+1]))
            binary = binary1 + binary2
            plain += ALPHABET[int(binary, 2) % len(ALPHABET)]
    return plain

def shift(c, k):
    t1 = ord(c) - LOWERCASE_OFFSET
    t2 = ord(k) - LOWERCASE_OFFSET
    return ALPHABET[(t1 + t2) % len(ALPHABET)]

def deshift(c, k):
    t2 = ord(k) - LOWERCASE_OFFSET
    t1 = ALPHABET.index(c)
    return ALPHABET[(t1 - t2 + LOWERCASE_OFFSET) % len(ALPHABET)]

print(enc)
deshifted = [""] * len(ALPHABET)
for i, k in enumerate(ALPHABET):
    for c in enc:
        deshifted[i] += deshift(c, k)

print(deshifted)

for d in deshifted:
     print(b16_decode(d))
