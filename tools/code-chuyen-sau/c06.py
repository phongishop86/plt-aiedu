import numpy as np
anh = np.array([[0,0,0,9,9,9]]*6)          # ảnh 6x6: trái tối, phải sáng
loc = np.array([[-1,0,1]]*3)               # bộ lọc tìm cạnh dọc
ra = np.zeros((4,4), dtype=int)
for i in range(4):
    for j in range(4):
        ra[i,j] = (anh[i:i+3, j:j+3] * loc).sum()   # trượt và nhân
print(anh[0]); print(ra)
